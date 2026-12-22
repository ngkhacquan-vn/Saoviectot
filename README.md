# Bảng Sao Ngoan — Chấm Điểm & Đổi Thưởng Gia Đình

Web app đa người dùng chấm điểm việc tốt/việc chưa tốt cho các con, quy đổi giờ chơi iPad/TV với nhiều đồng hồ đếm ngược song song, và đồng bộ dữ liệu theo từng tài khoản gia đình.

## Tính năng tài khoản
- **Nhiều tài khoản độc lập**: Mỗi gia đình tự tạo tài khoản bằng Email/Mật khẩu hoặc **Đăng nhập bằng Google**; dữ liệu của từng tài khoản được tách biệt hoàn toàn.
- **Đăng nhập bằng Google (Google Identity Services)**: Xác thực trực tiếp bằng tài khoản Google hiện đại.

---

## Cách bật nút "Đăng nhập bằng Google" trên Vercel

1. Truy cập [Google Cloud Console — Credentials](https://console.cloud.google.com/apis/credentials).
2. Tạo (hoặc chọn) một Project → bấm **+ CREATE CREDENTIALS** → **OAuth client ID**.
   - Nếu được hỏi, cấu hình **OAuth consent screen** (chọn **External**, điền tên app `Bảng Sao Ngoan` và email của bạn).
3. Chọn **Application type**: `Web application`.
4. Trong mục **Authorized JavaScript origins**, thêm:
   - `https://saoviectot.vercel.app` *(hoặc domain Vercel của bạn)*
   - `http://localhost:8765` *(nếu muốn test cả trên máy cá nhân)*
5. Bấm **Create** và copy **Client ID** (dạng `xxxx.apps.googleusercontent.com`).
6. Vào **Vercel Dashboard** → Project `Saoviectot` → **Settings** → **Environment Variables**, thêm:
   - `GOOGLE_CLIENT_ID` = *(Client ID vừa copy)*
   - `AUTH_SECRET` = *(một chuỗi bí mật ngẫu nhiên bất kỳ, dài tối thiểu 32 ký tự)*
7. Vào tab **Deployments** → bấm **Redeploy** bản mới nhất. Nút **Tiếp tục bằng Google** sẽ tự động xuất hiện ngay trên trang đăng nhập!
