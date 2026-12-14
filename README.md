# Bảng Sao Ngoan — Chấm Điểm & Đổi Thưởng Gia Đình

Web app chấm điểm việc tốt/việc chưa tốt cho các con, quy đổi giờ chơi iPad/TV với nhiều đồng hồ đếm ngược song song, và đồng bộ dữ liệu giữa máy tính và iPad.

## Cấu trúc thư mục
- `index.html`, `styles.css`, `app.js`: Giao diện và logic ứng dụng.
- `api/state.js`, `api/network-info.js`, `vercel.json`, `package.json`: Chạy online trên **Vercel** (lưu dữ liệu qua **Upstash Redis**).
- `server.py`: Chạy cục bộ trên máy Mac/Windows trong mạng Wi-Fi gia đình (lưu vào `data/state.json`).

---

## Cách đưa lên Vercel (Chạy Online 24/7)

### Bước 1: Đưa thư mục này lên GitHub
1. Đăng nhập [github.com](https://github.com) → bấm **New repository** (đặt tên ví dụ `bang-sao-ngoan`, có thể chọn **Private**).
2. Tải toàn bộ các file trong thư mục này lên repository (trừ thư mục `data/` nếu có).

### Bước 2: Deploy trên Vercel
1. Đăng nhập [vercel.com](https://vercel.com) (bằng tài khoản GitHub).
2. Bấm **Add New...** → **Project** → chọn repository `bang-sao-ngoan` → bấm **Deploy**.

### Bước 3: Gắn kho lưu trữ Upstash Redis (bắt buộc để đồng bộ)
1. Trong Project vừa tạo trên Vercel, mở tab **Storage**.
2. Bấm **Create Database** → chọn **Upstash Redis** (chọn gói **Free**) → bấm **Continue** / **Create** để gắn vào Project.
3. Sau khi gắn xong, vào tab **Deployments** → bấm **Redeploy** ở bản deploy mới nhất để nhận biến môi trường mới.

### Bước 4: Mở trên iPad & Máy tính
- Truy cập đường link `https://...vercel.app` mà Vercel cấp.
- Nên vào **⚙️ Tùy chỉnh** đặt **Mã PIN phụ huynh (4 số)** để tránh bé tự cộng sao khi mở trên iPad.
- Trên iPad, mở bằng Safari → bấm nút **Chia sẻ** → **Thêm vào màn hình chính (Add to Home Screen)** để dùng như app.
