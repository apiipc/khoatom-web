# KHOATOM Website

Website điện mặt trời KHOATOM với **quản trị đầy đủ**: đăng nhập admin, sửa nội dung, ảnh, giá, báo giá, thông số lắp đặt.

## Tính năng quản trị

- Đăng nhập tài khoản admin (bảo mật JWT + cookie)
- **Cài đặt & ảnh**: logo, banner, hotline, email, địa chỉ, tiêu đề các trang
- **Báo giá**: thêm/sửa gói, giá, ảnh từng gói
- **Bảng so sánh**, **Thông số lắp đặt**, **Bảng kỹ thuật**
- **Dịch vụ**, **Dự án**, **Lợi ích**, **Menu**, **Quy trình**
- Upload ảnh (lưu trong `public/uploads/`)
- Xem yêu cầu liên hệ từ form trang thông số

## Khởi tạo lần đầu

```bash
cd wed2
npm install
npx vercel env pull .env.local   # Supabase + Blob (sau khi Connect to Project)
npm run db:push                  # tạo bảng trên Postgres
npm run db:seed                  # dữ liệu mẫu + admin
npm run db:seed
npm run dev        # tự chạy prisma generate trước khi start
```

Nếu lỗi 500: xóa cache rồi chạy lại:

```bash
rm -rf .next
npm run db:push && npm run db:seed
npm run dev
```

- Website: http://localhost:3000  
- Admin: http://localhost:3000/admin/login  

**Tài khoản mặc định** (sau seed):

- Email: `admin@khoatom.vn`
- Mật khẩu: `admin123`

Đổi trong file `.env`: `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`.

## Deploy Vercel

1. Push code lên GitHub
2. Import project trên Vercel, **Root Directory**: `wed2`
3. Thêm biến môi trường:
   - `AUTH_SECRET` — chuỗi bí mật dài (≥ 32 ký tự)
   - `POSTGRES_PRISMA_URL` + `POSTGRES_URL_NON_POOLING` — từ Supabase (Vercel Storage)
   - `ADMIN_EMAIL`, `ADMIN_PASSWORD` — để seed lần đầu
4. Build: `npm run build` (đã gồm `prisma generate`)
5. Sau deploy, chạy seed một lần (terminal Vercel hoặc local trỏ `DATABASE_URL` production)

**Lưu ý ảnh trên Vercel:** upload file vào `public/uploads` có thể mất khi redeploy. Production nên dùng Vercel Blob hoặc CDN; hiện tại phù hợp dev / VPS.

## Cấu trúc trang

| URL | Mô tả |
|-----|--------|
| `/` | Trang chủ |
| `/bao-gia` | Bảng báo giá |
| `/thong-so` | Thông số + form đăng ký |
| `/admin` | Dashboard (cần đăng nhập) |
