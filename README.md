[README.md](https://github.com/user-attachments/files/35604058/README.md)
# PyHọc – Trang web học Python (Bài giảng · Thực hành · Ôn tập · Trợ lý ảo)

## Chạy thử trên máy
Mở file `index.html` bằng trình duyệt (cần Internet để tải Python/Pyodide lần đầu).
Hoặc dùng VS Code → cài tiện ích **Live Server** → chuột phải `index.html` → *Open with Live Server*.

## Thêm nội dung (chỉ sửa file `js/data.js`)
- **Bài giảng:** thêm một object vào mảng `LESSONS` (copy bài mẫu). Chèn `<div class="try" data-i="0"></div>` để có ô code chạy thử.
- **Bài tập:** thêm vào `EXERCISES` (đề, code mẫu, `tests`, gợi ý, lời giải).
- **Trắc nghiệm / flashcard / câu hỏi trợ lý:** thêm vào `QUIZ`, `FLASH`, `FAQ`.

## Đăng lên GitHub Pages
1. Tạo repository Public trên github.com (ví dụ `python-learning`).
2. Tải toàn bộ nội dung thư mục này lên (file `index.html` phải nằm ở thư mục gốc của repo).
3. Settings → Pages → Branch: `main`, thư mục `/ (root)` → Save.
4. Sau 1–2 phút truy cập: `https://<tên-tài-khoản>.github.io/python-learning/`

## Bật trợ lý AI thật (tùy chọn)
1. Tạo Cloudflare Worker, dán nội dung `ai-proxy/worker.js`.
2. Đặt Secret `ANTHROPIC_API_KEY` và biến `ALLOWED_ORIGIN` trong Cloudflare.
3. Dán địa chỉ Worker vào `AI_ENDPOINT` ở đầu file `js/chatbot.js`.
Không bao giờ ghi API key trực tiếp vào code của trang web.

## Hạn chế cần biết
- Lần đầu chạy Python phải tải khoảng vài chục MB (Pyodide), sau đó trình duyệt sẽ lưu đệm.
- Vòng lặp vô hạn trong code của người học sẽ làm treo tab; cần tải lại trang.
- Tiến độ lưu trong trình duyệt (localStorage), đổi máy/xóa dữ liệu trình duyệt sẽ mất.
