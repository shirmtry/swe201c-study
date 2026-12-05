# SWE201C · PE — bài làm thực hành

Thư mục này là một **website tĩnh độc lập**, chỉ chứa 3 đề **PE** (Practical Exam):

| Slug | Đề | Nội dung | Câu | Điểm |
| --- | --- | --- | --- | --- |
| `b5` | SP26 — B5 PE | Hotel Booking (HOBS) | 6 | 10 |
| `no1` | SP26 — NO1 PE | Convenient Store (CSCMS) | 6 | 10 |
| `no2` | SP26 — NO2 PE | Clinic Management (CMS) | 6 | 10 |

FE **không** nằm trong thư mục này.

## Chạy thử

Không cần build. Mở trực tiếp `pe/index.html` bằng trình duyệt (double-click) là được — dữ liệu đã được nhúng sẵn trong `assets/data.js` nên không cần server.

Nếu muốn chạy qua HTTP:

```powershell
npx serve pe
# hoặc
npx http-server pe
```

## Có gì trong đây

- `index.html` — khung trang.
- `assets/style.css` — giao diện sáng/tối, responsive, style khi in.
- `assets/app.js` — hash routing, render markdown, sơ đồ Mermaid, ẩn/hiện đề, copy bài làm, lightbox ảnh đề.
- `data/` — 3 file JSON đã chuẩn hoá (Unicode NFC, whitespace gọn) + `index.json`.
- `assets/data.js` — bản nhúng của dữ liệu, để mở `index.html` trực tiếp bằng `file://`.
- `images/` — ảnh đề gốc của từng bài.
- `vendor/` — `marked` và `mermaid` bundle sẵn, không phụ thuộc CDN.

## Tính năng chính

- **Đề và bài làm song song**: mỗi câu là một hàng, đề bên trái — bài làm bên phải.
- **Hướng dẫn & suy luận tiếng Việt**: mỗi câu có thêm khối `Hướng dẫn làm & suy luận` gồm 3 phần: trích xuất suy luận, các bước làm, mẹo ăn điểm. Phần **bài làm vẫn giữ nguyên tiếng Anh**.
- **Ẩn đề**: nút `Ẩn đề` trên thanh trên cùng (lưu lựa chọn vào `localStorage`), hoặc nút `Ẩn đề` riêng từng câu.
- **Chế độ xem**: `Đề + bài làm` / `Chỉ bài làm`.
- **Ảnh đề gốc**: mở lightbox 3 trang ảnh của từng đề.
- **Copy bài làm** từng câu, **In / PDF** toàn bộ.
- **Dark mode**, tự nhớ lựa chọn.
- **Sơ đồ Mermaid** (câu 5, 6) render trực tiếp.

## Deploy lên Vercel

Cách nhanh nhất từ thư mục gốc repo:

```powershell
npm run deploy:pe
```

Hoặc deploy thủ công:

```powershell
cd pe
vercel deploy --prod --yes
```

Lần đầu Vercel sẽ hỏi/tạo project; các lần sau chỉ cần chạy lại lệnh trên. Không cần `buildCommand` vì đây là static site.

## Cập nhật dữ liệu

Nếu sửa `public/data/b5.json`, `no1.json`, `no2.json`, ảnh trong `public/images/`, hoặc nội dung hướng dẫn trong `scripts/pe-guides.mjs`, chạy lại:

```powershell
node scripts/build-pe-folder.mjs
```

Script sẽ chuẩn hoá lại nội dung, gắn hướng dẫn tiếng Việt vào từng câu, chép ảnh và bundle lại `marked`/`mermaid` vào `pe/`.
