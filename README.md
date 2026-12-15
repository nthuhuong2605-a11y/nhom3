# Website AI nhập vai Trần Quốc Toản

Đây là bộ mã website có frontend và backend. Khác bản HTML demo trước, bản này gọi mô hình AI qua OpenAI API để trả lời câu hỏi tự do trong phạm vi bài học. API key chỉ được lưu ở máy chủ, không đưa vào mã trình duyệt.

## Thành phần
- `public/index.html`: giao diện responsive, chat, micro nhận dạng tiếng Việt, đọc câu trả lời.
- `server.js`: backend Express, gọi OpenAI Responses API.
- `.env.example`: mẫu cấu hình.
- API key và chi phí API do chủ website quản lý.

## Chạy thử trên máy tính
Cần cài Node.js 20 trở lên.

1. Giải nén ZIP.
2. Mở Terminal/Command Prompt tại thư mục dự án.
3. Chạy `npm install`.
4. Sao chép `.env.example` thành `.env`.
5. Mở `.env`, điền API key của bạn vào `OPENAI_API_KEY=...`.
6. Chạy `npm start`.
7. Mở trình duyệt tại `http://localhost:3000`.

**Không gửi file `.env` cho học sinh, không đưa API key vào `public/index.html` hoặc kho mã công khai.**

## Đưa website lên Internet
Bạn cần một dịch vụ hosting hỗ trợ Node.js (ví dụ Render, Railway hoặc VPS), sau đó:
1. Tải toàn bộ thư mục dự án lên hosting hoặc đưa vào kho Git riêng.
2. Đặt lệnh chạy là `npm start`.
3. Thêm biến môi trường `OPENAI_API_KEY` trong phần Environment/Secrets của hosting.
4. Có thể đặt `OPENAI_MODEL` là `gpt-4.1-mini` hoặc một model mà tài khoản API của bạn được cấp quyền.
5. Triển khai và dùng URL HTTPS do hosting cấp để chia sẻ với học sinh.

Không thể tạo URL công khai chỉ bằng việc tải ZIP xuống; cần tài khoản hosting và cấu hình API key. Việc gọi API có thể phát sinh phí theo mức sử dụng và giá hiện hành của OpenAI.

## Giọng nói
- Nhận dạng giọng nói dùng Web Speech API của trình duyệt; thường hoạt động tốt hơn trên Chrome/Edge và trong môi trường HTTPS.
- Đọc câu trả lời dùng giọng tiếng Việt có sẵn trên thiết bị. Không thể bảo đảm luôn là giọng nam; lựa chọn giọng phụ thuộc hệ điều hành và trình duyệt.
- Nếu trình duyệt không hỗ trợ micro, học sinh vẫn có thể nhập câu hỏi bằng bàn phím.

## Lưu ý nội dung
Chatbot được hướng dẫn nhập vai văn học, không phải bản ghi lời nói lịch sử. Học sinh cần đối chiếu câu trả lời với văn bản *Lá cờ thêu sáu chữ vàng* (Nguyễn Huy Tưởng) và tài liệu học tập. Không nên coi mọi lời chatbot diễn đạt là trích dẫn nguyên tác.
