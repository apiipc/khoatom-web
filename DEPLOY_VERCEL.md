# Deploy lên Vercel

## Trạng thái hiện tại

| Hạng mục | OK? |
|----------|-----|
| `npm run build` (Next.js) | Có |
| Trang `/`, `/bao-gia`, `/dich-vu`, admin | Có |
| SQLite local (`prisma/dev.db`) | Chỉ chạy trên máy bạn |

**Lưu ý:** Vercel **không lưu được** file SQLite. Trên production cần **Postgres** (Neon miễn phí).

---

## Các bước deploy (khoảng 10 phút)

### 1. Đưa code lên GitHub

```bash
cd wed2
git init
git add .
git commit -m "KHOATOM website"
git remote add origin <url-repo-github>
git push -u origin main
```

### 2. Tạo database Neon (miễn phí)

1. Vào [neon.tech](https://neon.tech) → tạo project
2. Copy chuỗi kết nối **PostgreSQL** (dạng `postgresql://user:pass@host/db?sslmode=require`)

### 3. Đổi Prisma sang Postgres (một lần)

Trong `prisma/schema.prisma`, sửa:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

Trên máy local (tạm dùng Neon để đồng bộ):

```bash
# .env — dán connection string Neon
DATABASE_URL="postgresql://..."
npm run db:push
npm run db:seed
```

### 4. Import project trên Vercel

1. [vercel.com](https://vercel.com) → **Add New Project**
2. Import repo GitHub
3. **Root Directory:** `wed2` (nếu repo chứa nhiều thư mục)
4. Framework: **Next.js** (tự nhận)

### 5. Biến môi trường (Settings → Environment Variables)

| Tên | Giá trị |
|-----|---------|
| `DATABASE_URL` | Connection string Neon (Production) |
| `AUTH_SECRET` | Chuỗi bí mật dài ≥ 32 ký tự (tự đặt) |
| `ADMIN_EMAIL` | `admin@khoatom.vn` |
| `ADMIN_PASSWORD` | Mật khẩu admin mạnh (đổi khỏi admin123) |

### 6. Deploy

Bấm **Deploy**. Build chạy: `prisma generate` + `next build`.

Sau deploy lần đầu, chạy seed **một lần** (trên máy, trỏ `DATABASE_URL` production):

```bash
DATABASE_URL="postgresql://..." npm run db:seed
```

### 7. Kiểm tra

- Trang chủ: `https://<ten-project>.vercel.app`
- Dịch vụ: `https://<ten-project>.vercel.app/dich-vu`
- Admin: `https://<ten-project>.vercel.app/admin/login`

---

## Upload ảnh trên Vercel

Ảnh admin upload vào `public/uploads/` **có thể mất** khi redeploy. Production nên dùng [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) sau này.

---

## Deploy bằng CLI (tùy chọn)

```bash
npm i -g vercel
cd wed2
vercel login
vercel
# làm theo hướng dẫn, thêm env vars trên dashboard
vercel --prod
```
