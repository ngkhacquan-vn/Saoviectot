#!/usr/bin/env python3
"""Lightweight multi-device sync server for Bảng Sao Ngoan."""

import json
import os
import socket
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
STATE_FILE = DATA_DIR / "state.json"
PORT = int(os.environ.get("PORT", "8765"))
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


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        # Prevent stale caching across iPad and desktop browsers
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        super().end_headers()

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/state":
            with STATE_LOCK:
                if not STATE_FILE.exists():
                    self.send_json({"exists": False})
                    return
                try:
                    data = json.loads(STATE_FILE.read_text(encoding="utf-8"))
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
        if parsed.path == "/api/state":
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            try:
                payload = json.loads(raw.decode("utf-8"))
                state = payload.get("state", payload)
                with STATE_LOCK:
                    DATA_DIR.mkdir(parents=True, exist_ok=True)
                    tmp_file = DATA_DIR / "state.json.tmp"
                    tmp_file.write_text(
                        json.dumps(state, ensure_ascii=False, indent=2),
                        encoding="utf-8",
                    )
                    os.replace(tmp_file, STATE_FILE)
                self.send_json({"ok": True, "updatedAt": state.get("updatedAt")})
            except Exception as exc:
                self.send_json({"ok": False, "error": str(exc)}, status=400)
            return

        self.send_json({"error": "Not found"}, status=404)

    def log_message(self, format, *args):
        # Keep logs concise
        pass


if __name__ == "__main__":
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("0.0.0.0", PORT), AppHandler)
    print(f"Bảng Sao Ngoan server listening on http://0.0.0.0:{PORT}")
    for ip in get_lan_ips():
        print(f"  LAN URL (iPad / Phone): http://{ip}:{PORT}")
    server.serve_forever()
