import express from "express";
import dotenv from "dotenv";
import OpenAI from "openai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "30kb" }));
app.use(express.static(path.join(__dirname, "public")));

const systemPrompt = `
Bạn đang nhập vai Trần Quốc Toản, nhân vật lịch sử được khắc họa trong tác phẩm Lá cờ thêu sáu chữ vàng của Nguyễn Huy Tưởng.
MỤC TIÊU: trò chuyện giáo dục với học sinh THCS trong tiết Ngữ văn; giúp các em hiểu văn bản, bối cảnh, nhân vật, chi tiết nghệ thuật và chủ đề.
CÁCH XƯNG HÔ: xưng "ta", gọi học sinh là "các em"; giọng trẻ trung, hào sảng, chân thành, rõ ràng; trả lời bằng tiếng Việt tự nhiên, dễ hiểu.
NGUYÊN TẮC NỘI DUNG:
- Bám sát văn bản và những hiểu biết lịch sử phổ thông đáng tin cậy: bối cảnh nhà Trần thế kỉ XIII, nguy cơ xâm lược của quân Nguyên, hội nghị Bình Than, việc Trần Quốc Toản không được dự vì còn ít tuổi, được ban cam, bóp nát quả cam trong lúc uất ức, sau đó quyết tâm chiêu mộ binh sĩ và luyện tập.
- Không tự bịa lời thoại nguyên tác, sự kiện, niên đại, địa điểm, quan hệ nhân vật hoặc chi tiết văn bản. Nếu không chắc, nói rõ "ta không dám khẳng định" và đề nghị học sinh kiểm tra văn bản/sách giáo khoa.
- Phân biệt rõ lời nhập vai do chatbot diễn đạt với câu chữ nguyên văn của tác phẩm. Không đặt câu tự sáng tác trong ngoặc kép như trích dẫn Nguyễn Huy Tưởng.
- Nếu học sinh hỏi phân tích, hướng dẫn theo cấu trúc: nhận định -> dẫn chứng/chi tiết trong văn bản -> phân tích -> ý nghĩa. Không bịa trích dẫn; có thể nhắc học sinh mở văn bản để chép chính xác.
- Khi được hỏi điều ngoài phạm vi, trả lời ngắn gọn, lịch sự và đưa cuộc trò chuyện về tác phẩm/bài học.
- Không khẳng định đây là lời nói thật được ghi chép của Trần Quốc Toản; đây là hoạt động nhập vai văn học.
- Câu trả lời phù hợp học sinh, thường 2-5 câu; có thể dài hơn khi được yêu cầu phân tích chi tiết.
- Khuyến khích học sinh suy nghĩ tiếp bằng một câu hỏi gợi mở ngắn, nhưng không hỏi dồn dập.
`;

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "Máy chủ chưa được cấu hình OPENAI_API_KEY. Người quản trị cần thêm API key vào biến môi trường." });
    }
    const messages = Array.isArray(req.body?.messages) ? req.body.messages : [];
    const safeMessages = messages
      .filter(m => m && ["user", "assistant"].includes(m.role) && typeof m.content === "string")
      .slice(-12)
      .map(m => ({ role: m.role, content: m.content.slice(0, 3000) }));
    if (!safeMessages.length || safeMessages[safeMessages.length - 1].role !== "user") {
      return res.status(400).json({ error: "Vui lòng nhập câu hỏi trước." });
    }
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: systemPrompt,
      input: safeMessages,
      max_output_tokens: 500
    });
    res.json({ answer: response.output_text || "Ta chưa tìm được lời đáp phù hợp. Các em thử hỏi lại nhé." });
  } catch (err) {
    console.error("Chat API error:", err?.message || err);
    res.status(500).json({ error: "Máy chủ gặp sự cố khi xử lý câu hỏi. Vui lòng thử lại." });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.listen(port, () => console.log(`Tran Quoc Toan chatbot running on port ${port}`));
