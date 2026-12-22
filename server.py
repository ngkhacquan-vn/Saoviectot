#!/usr/bin/env python3
"""Multi-device + Multi-user local sync server for Bảng Sao Ngoan."""

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import socket
import threading
import time
import urllib.parse
import urllib.request
import uuid
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
STATES_DIR = DATA_DIR / "states"
USERS_FILE = DATA_DIR / "users.json"
PORT = int(os.environ.get("PORT", "8765"))
GOOGLE_CLIENT_ID = os.environ.get("GOOGLE_CLIENT_ID", "")
AUTH_SECRET = os.environ.get("AUTH_SECRET", "dev_local_secret_change_me")
SESSION_COOKIE = "bsn_session"
SESSION_MAX_AGE = 60 * 60 * 24 * 30
STATE_LOCK = threading.Lock()


def get_lan_ips():
    ips = set()
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.connect(("192.168.1.1", 80))
        ips.add(sock.getsockname()[0])
        sock.close()
    except OSError:
        pass
    try:
        hostname_ips = socket.gethostbyname_ex(socket.gethostname())[2]
        for ip in hostname_ips:
            if not ip.startswith("127."):
                ips.add(ip)
    except OSError:
        pass
    return sorted(ips)


def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def b64url_decode(data: str) -> bytes:
    padding = "=" * (-len(data) % 4)
    return base64.urlsafe_b64decode(data + padding)


def sign_session(user: dict) -> str:
    payload = {
        "id": user["id"],
        "name": user["name"],
        "email": user["email"],
        "picture": user.get("picture", ""),
        "provider": user.get("provider", "email"),
        "exp": int(time.time()) + SESSION_MAX_AGE,
    }
    encoded = b64url_encode(json.dumps(payload, ensure_ascii=False).encode("utf-8"))
    sig = b64url_encode(
        hmac.new(AUTH_SECRET.encode("utf-8"), encoded.encode("ascii"), hashlib.sha256).digest()
    )
    return f"{encoded}.{sig}"


def verify_session(token: str):
    if not token or "." not in token:
        return None
    encoded, sig = token.split(".", 1)
    expected = b64url_encode(
        hmac.new(AUTH_SECRET.encode("utf-8"), encoded.encode("ascii"), hashlib.sha256).digest()
    )
    if not hmac.compare_digest(sig, expected):
        return None
    try:
        payload = json.loads(b64url_decode(encoded).decode("utf-8"))
        if not payload.get("id") or payload.get("exp", 0) < int(time.time()):
            return None
        return payload
    except Exception:
        return None


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120000)
    return f"{salt}:{dk.hex()}"


def verify_password(password: str, stored: str) -> bool:
    if not stored or ":" not in stored:
        return False
    salt, key_hex = stored.split(":", 1)
    dk = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 120000)
    return hmac.compare_digest(dk.hex(), key_hex)


def load_users() -> dict:
    if not USERS_FILE.exists():
        return {}
    try:
        return json.loads(USERS_FILE.read_text(encoding="utf-8"))
    except Exception:
        return {}


def save_users(users: dict):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = DATA_DIR / "users.json.tmp"
    tmp.write_text(json.dumps(users, ensure_ascii=False, indent=2), encoding="utf-8")
    os.replace(tmp, USERS_FILE)


def safe_user_state_file(user_id: str) -> Path:
    safe_id = re.sub(r"[^a-zA-Z0-9_-]", "_", user_id)
    return STATES_DIR / f"{safe_id}.json"


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def get_session_user(self):
        cookie_header = self.headers.get("Cookie", "")
        if not cookie_header:
            return None
        c = SimpleCookie()
        c.load(cookie_header)
        morsel = c.get(SESSION_COOKIE)
        if not morsel:
            return None
        return verify_session(urllib.parse.unquote(morsel.value))

    def read_json_body(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        return json.loads(raw.decode("utf-8"))

    def send_json(self, payload, status=200, extra_headers=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()
        self.wfile.write(body)

    def session_cookie_header(self, user: dict) -> str:
        token = urllib.parse.quote(sign_session(user), safe="")
        return f"{SESSION_COOKIE}={token}; Path=/; HttpOnly; SameSite=Lax; Max-Age={SESSION_MAX_AGE}"

    def clear_cookie_header(self) -> str:
        return f"{SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"

    def do_GET(self):
        parsed = urlparse(self.path)

        if parsed.path == "/api/auth/config":
            self.send_json({"googleClientId": GOOGLE_CLIENT_ID})
            return

        if parsed.path == "/api/auth/me":
            user = self.get_session_user()
            if not user:
                self.send_json({"authenticated": False, "user": None})
            else:
                self.send_json({"authenticated": True, "user": user})
            return

        if parsed.path == "/api/state":
            user = self.get_session_user()
            if not user:
                self.send_json({"ok": False, "error": "Chưa đăng nhập."}, status=401)
                return
            with STATE_LOCK:
                state_file = safe_user_state_file(user["id"])
                if not state_file.exists():
                    self.send_json({"exists": False})
                    return
                try:
                    data = json.loads(state_file.read_text(encoding="utf-8"))
                    self.send_json({"exists": True, "state": data})
                except Exception as exc:
                    self.send_json({"error": str(exc)}, status=500)
            return

        if parsed.path == "/api/network-info":
            ips = get_lan_ips()
            urls = [f"http://{ip}:{PORT}" for ip in ips]
            self.send_json({"port": PORT, "ips": ips, "urls": urls})
            return

        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)

        if parsed.path == "/api/auth/register":
            try:
                body = self.read_json_body()
                name = str(body.get("name", "")).strip()
                email = str(body.get("email", "")).strip().lower()
                password = str(body.get("password", ""))
                if len(name) < 2:
                    self.send_json({"error": "Vui lòng nhập tên hiển thị (tối thiểu 2 ký tự)."}, status=400)
                    return
                if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
                    self.send_json({"error": "Địa chỉ email không hợp lệ."}, status=400)
                    return
                if len(password) < 6:
                    self.send_json({"error": "Mật khẩu cần tối thiểu 6 ký tự."}, status=400)
                    return

                with STATE_LOCK:
                    users = load_users()
                    if email in users:
                        self.send_json({"error": "Email này đã được đăng ký. Vui lòng đăng nhập."}, status=409)
                        return
                    user = {
                        "id": f"local_{uuid.uuid4()}",
                        "name": name,
                        "email": email,
                        "picture": "",
                        "provider": "email",
                        "passwordHash": hash_password(password),
                    }
                    users[email] = user
                    save_users(users)

                public_user = {k: user[k] for k in ("id", "name", "email", "picture", "provider")}
                self.send_json(
                    {"ok": True, "user": public_user},
                    extra_headers={"Set-Cookie": self.session_cookie_header(public_user)},
                )
            except Exception as exc:
                self.send_json({"error": str(exc)}, status=400)
            return

        if parsed.path == "/api/auth/login":
            try:
                body = self.read_json_body()
                email = str(body.get("email", "")).strip().lower()
                password = str(body.get("password", ""))
                with STATE_LOCK:
                    users = load_users()
                    user = users.get(email)
                if not user or not verify_password(password, user.get("passwordHash", "")):
                    self.send_json({"error": "Email hoặc mật khẩu chưa chính xác."}, status=401)
                    return
                public_user = {k: user.get(k, "") for k in ("id", "name", "email", "picture", "provider")}
                self.send_json(
                    {"ok": True, "user": public_user},
                    extra_headers={"Set-Cookie": self.session_cookie_header(public_user)},
                )
            except Exception as exc:
                self.send_json({"error": str(exc)}, status=400)
            return

        if parsed.path == "/api/auth/google":
            if not GOOGLE_CLIENT_ID:
                self.send_json({"error": "Chưa cấu hình GOOGLE_CLIENT_ID."}, status=503)
                return
            try:
                body = self.read_json_body()
                credential = str(body.get("credential", ""))
                url = f"https://oauth2.googleapis.com/tokeninfo?id_token={urllib.parse.quote(credential)}"
                with urllib.request.urlopen(url, timeout=8) as resp:
                    info = json.loads(resp.read().decode("utf-8"))
                if info.get("aud") != GOOGLE_CLIENT_ID:
                    self.send_json({"error": "Token Google không khớp ứng dụng."}, status=401)
                    return
                public_user = {
                    "id": f"google_{info['sub']}",
                    "name": info.get("name") or info["email"].split("@")[0],
                    "email": info["email"],
                    "picture": info.get("picture", ""),
                    "provider": "google",
                }
                self.send_json(
                    {"ok": True, "user": public_user},
                    extra_headers={"Set-Cookie": self.session_cookie_header(public_user)},
                )
            except Exception as exc:
                self.send_json({"error": str(exc)}, status=401)
            return

        if parsed.path == "/api/auth/logout":
            self.send_json({"ok": True}, extra_headers={"Set-Cookie": self.clear_cookie_header()})
            return

        if parsed.path == "/api/state":
            user = self.get_session_user()
            if not user:
                self.send_json({"ok": False, "error": "Chưa đăng nhập."}, status=401)
                return
            try:
                payload = self.read_json_body()
                state = payload.get("state", payload)
                with STATE_LOCK:
                    STATES_DIR.mkdir(parents=True, exist_ok=True)
                    state_file = safe_user_state_file(user["id"])
                    tmp_file = state_file.with_suffix(".json.tmp")
                    tmp_file.write_text(
                        json.dumps(state, ensure_ascii=False, indent=2),
                        encoding="utf-8",
                    )
                    os.replace(tmp_file, state_file)
                self.send_json({"ok": True, "updatedAt": state.get("updatedAt")})
            except Exception as exc:
                self.send_json({"ok": False, "error": str(exc)}, status=400)
            return

        self.send_json({"error": "Not found"}, status=404)

    def log_message(self, format, *args):
        pass


if __name__ == "__main__":
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    STATES_DIR.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), AppHandler)
    print(f"Bảng Sao Ngoan server listening on http://0.0.0.0:{PORT}")
    for ip in get_lan_ips():
        print(f"  LAN URL (iPad / Phone): http://{ip}:{PORT}")
    server.serve_forever()
