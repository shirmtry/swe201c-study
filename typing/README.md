# SWE201C · PE Typing — luyện gõ đáp án

Website tĩnh độc lập để luyện gõ lại đáp án của 3 đề PE:

| Đề | Nội dung | Bài luyện |
| --- | --- | --- |
| `b5` | Hotel Booking (HOBS) | 6 |
| `no1` | Convenient Store (CSCMS) | 6 |
| `no2` | Clinic Management (CMS) | 6 |

## Cách dùng

1. Chọn đề → chọn câu.
2. Nhìn **Đáp án để gõ** ở bên trái, gõ lại vào ô bên phải.
3. Gõ xong, nhấn **Enter** (hoặc bấm **Nộp bài**).
4. Hệ thống đếm ngược **5 giây**, sau đó hiện:
   - **% chính xác**
   - **WPM** (words per minute)
   - **CPM** (characters per minute)
   - thời gian, % hoàn thành, số ký tự đúng/sai.

`Shift + Enter` để xuống dòng nếu cần. Điểm tốt nhất mỗi bài được lưu trong `localStorage`.

## Chạy thử

Mở trực tiếp `typing/index.html` bằng trình duyệt là được — dữ liệu đã được nhúng trong `assets/data.js`.

Hoặc chạy static server:

```powershell
npx serve typing
```

## Cấu trúc

- `index.html` — khung trang.
- `assets/app.js` — routing, timer, chấm điểm, lưu kỷ lục.
- `assets/style.css` — giao diện sáng/tối, responsive.
- `assets/data.js` — dữ liệu nhúng (sinh tự động).
- `data/` — JSON của 3 đề (sinh tự động).

## Build dữ liệu

Dữ liệu lấy từ `pe/data/*.json` (phần `answer` tiếng Anh), bỏ markdown và chuẩn hoá ký tự đặc biệt cho dễ gõ:

```powershell
node scripts/build-typing-folder.mjs
```

## Deploy

```powershell
npm run deploy:typing
```

hoặc:

```powershell
cd typing
vercel deploy --prod --yes
```
