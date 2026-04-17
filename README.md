# Wedding Web (Next.js full-stack tối ưu chi phí)

## 1) Phân tích theo sơ đồ của bạn

Từ mindmap, hệ thống được tách thành 7 module:

1. **Nhân vật (cô dâu/chú rể)**: thông tin cơ bản, lịch sử tình yêu, thời gian lễ.
2. **Ảnh**: trước lễ / sau lễ.
3. **Khách mời**: danh bạ khách, nhóm dự tiệc, giờ mời, xác nhận tham dự, ID Facebook.
4. **Thời gian dự tiệc**: khung giờ (7h-17h).
5. **Gửi lời chúc**: khách để lại lời chúc.
6. **Thiệp mời online**: landing page public.
7. **Hậu cần**: quản lý chi phí + tổng hợp quà mừng.

## 2) Kiến trúc cost-optimized

- **Frontend + Backend API**: cùng một codebase Next.js App Router (giảm chi phí vận hành, giảm công DevOps).
- **Database**: SQLite + Prisma (gần như miễn phí ở giai đoạn đầu, triển khai đơn giản).
- **Deploy đề xuất**:
  - Giai đoạn MVP: 1 instance nhỏ (Railway/Fly.io/Render) chạy Next.js + volume cho SQLite.
  - Giai đoạn scale: tách DB sang Postgres free tier (Neon/Supabase), không đổi nhiều code vì đã dùng Prisma.
- **Ảnh cưới**:
  - MVP dùng URL CDN sẵn có.
  - Khi upload thực tế: dùng Cloudflare R2 (rẻ hơn S3 cho băng thông public).

## 3) Các route chính

- `/` landing page + RSVP + lời chúc.
- `/admin` dashboard hậu cần đơn giản.
- `GET /api/public` lấy dữ liệu trang chủ.
- `POST /api/rsvp` xác nhận tham gia.
- `POST /api/wishes` gửi lời chúc.

## 4) Chạy local

```bash
cp .env.example .env
npm install
npx prisma generate
npm run db:push
npm run db:seed
npm run dev
```

## 5) Mẹo giảm chi phí thêm

- Bật ISR/caching cho dữ liệu ít đổi.
- Dùng image CDN thay vì tự lưu ảnh trên VPS.
- Chỉ giữ 1 môi trường production + 1 preview khi cần.
- Theo dõi log theo sampling, tránh thu thập log quá chi tiết.

## 6) Gỡ lỗi `npm install` bị `403 Forbidden`

Nếu gặp lỗi như môi trường CI/container vừa rồi (`GET https://registry.npmjs.org/... 403`) thì xử lý theo checklist sau:

1. **Kiểm tra cấu hình npm registry hiện tại**

```bash
npm config get registry
npm config list
```

- Registry đúng cho npm public thường là: `https://registry.npmjs.org/`
- Nếu thấy đang trỏ vào mirror/private registry nội bộ, đổi lại:

```bash
npm config set registry https://registry.npmjs.org/
```

2. **Kiểm tra `.npmrc` ở 3 cấp**

- Project: `./.npmrc`
- User: `~/.npmrc`
- Global: file npm global config

Tìm các key có thể gây 403:

- `registry=...` sai
- `_authToken=...` hết hạn/sai quyền
- `always-auth=true` khi dùng registry public
- rule scope như `@org:registry=...` trỏ sai

3. **Nếu dùng private package hoặc GitHub Packages**

- Tạo lại token đúng scope (`read:packages` với GitHub Packages).
- Login lại:

```bash
npm logout
npm login
```

4. **Xóa cache và lock cũ rồi cài lại**

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

5. **Kiểm tra proxy/firewall doanh nghiệp**

- Nhiều hệ thống chặn `registry.npmjs.org` và trả 403.
- Kiểm tra các biến môi trường:

```bash
env | grep -i proxy
```

Nếu có proxy sai, unset rồi thử lại:

```bash
unset HTTP_PROXY HTTPS_PROXY http_proxy https_proxy
npm install
```

6. **Xác minh kết nối trực tiếp tới registry**

```bash
curl -I https://registry.npmjs.org/@prisma/client
```

- Nếu vẫn 403 ở bước này thì lỗi nằm ở network policy/tường lửa, không phải mã nguồn dự án.

7. **Trong CI/container bị policy chặn**

- Cần mở quyền outbound tới `registry.npmjs.org` hoặc cấu hình mirror npm nội bộ có whitelist package.
- Đây là tình huống đã xảy ra trong môi trường chạy hiện tại, nên không thể build/test đầy đủ cho tới khi hạ tầng cho phép truy cập registry.


## 7) Testing (không phụ thuộc npm install)

Trong môi trường bị chặn npm registry, bạn vẫn có thể chạy smoke test bằng Python stdlib:

```bash
python -m unittest -v tests/test_project_structure.py
```

Bộ test này kiểm tra:

- Các file scaffold quan trọng có tồn tại.
- Prisma schema có đủ domain model theo mindmap.
- API routes có export handler GET/POST đúng endpoint.
- Validation schema cơ bản đã được khai báo.
