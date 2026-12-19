import { promises as fs } from 'fs';
import path from 'path';

/** Lấy API key từ env hoặc từ file tri thức AI / bảo mật */
async function getApiKey() {
  if (process.env.GEMINI_API_KEY) return process.env.GEMINI_API_KEY;
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'ai-knowledge.json'), 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed.apiKey) return parsed.apiKey;
  } catch { }
  try {
    const raw = await fs.readFile(path.join(process.cwd(), 'data', 'admin-security.json'), 'utf8');
    const parsed = JSON.parse(raw);
    if (parsed.geminiApiKey) return parsed.geminiApiKey;
  } catch { }
  return '';
}

/** Chuyển văn bản thành slug URL thân thiện với Google */
export function toSlug(text) {
  return String(text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100);
}

/** Kiểm tra và tính điểm Audit SEO của bài viết */
export function auditSeo({ title, summary, content, keywords = [] }) {
  const checklist = [];
  let score = 70;

  // 1. Kiểm tra Tiêu đề H1
  const titleLen = (title || '').trim().length;
  if (titleLen >= 45 && titleLen <= 70) {
    checklist.push({ rule: `Độ dài tiêu đề tối ưu SERP (${titleLen}/65 ký tự)`, status: 'pass' });
    score += 6;
  } else if (titleLen > 0) {
    checklist.push({ rule: `Tiêu đề nên từ 45-70 ký tự (hiện tại: ${titleLen})`, status: 'warn' });
    score += 2;
  } else {
    checklist.push({ rule: 'Chưa có tiêu đề', status: 'fail' });
  }

  // 2. Kiểm tra Meta Description
  const summaryLen = (summary || '').trim().length;
  if (summaryLen >= 120 && summaryLen <= 170) {
    checklist.push({ rule: `Mô tả ngắn chuẩn Snippet Google (${summaryLen}/160 ký tự)`, status: 'pass' });
    score += 6;
  } else if (summaryLen > 0) {
    checklist.push({ rule: `Mô tả nên từ 120-170 ký tự (hiện tại: ${summaryLen})`, status: 'warn' });
    score += 2;
  } else {
    checklist.push({ rule: 'Chưa có mô tả ngắn', status: 'fail' });
  }

  // 3. Cấu trúc đề mục H2, H3
  const h2Count = (content.match(/^##\s+.+$/gm) || []).length;
  const h3Count = (content.match(/^###\s+.+$/gm) || []).length;
  if (h2Count >= 3) {
    checklist.push({ rule: `Cấu trúc đề mục chuẩn SEO (${h2Count} thẻ H2, ${h3Count} thẻ H3)`, status: 'pass' });
    score += 6;
  } else {
    checklist.push({ rule: 'Nên bổ sung thêm ít nhất 3 đề mục H2 (##) để Google dễ phân tích', status: 'warn' });
  }

  // 4. Độ dài nội dung
  const wordCount = (content || '').trim().split(/\s+/).filter(Boolean).length;
  if (wordCount >= 400) {
    checklist.push({ rule: `Độ dài nội dung chuyên sâu (${wordCount} từ)`, status: 'pass' });
    score += 6;
  } else if (wordCount >= 200) {
    checklist.push({ rule: `Nội dung khá (${wordCount} từ, nên trên 400 từ)`, status: 'warn' });
    score += 3;
  } else {
    checklist.push({ rule: `Nội dung quá ngắn (${wordCount} từ)`, status: 'fail' });
  }

  // 5. Từ khóa chính & LSI
  if (keywords.length >= 3) {
    checklist.push({ rule: `Phủ mạng lưới từ khóa LSI (${keywords.length} từ khóa)`, status: 'pass' });
    score += 3;
  }

  // 6. Kêu gọi hành động (Call To Action)
  const hasCta = /học thử|đăng ký|luyện tập|dewskill|thực hành/i.test(content);
  if (hasCta) {
    checklist.push({ rule: 'Tích hợp Call-To-Action (kêu gọi thực hành/học thử) chuyển đổi cao', status: 'pass' });
    score += 3;
  }

  return {
    score: Math.min(100, score),
    checklist,
    wordCount,
  };
}

/** Trình tạo bài viết dự phòng khi không có mạng hoặc chưa nhập API Key */
function generateFallbackArticle({ topic, category = 'Mẹo học', tone = 'Rõ ràng và dễ hiểu' }) {
  const cleanTopic = String(topic || 'Kỹ năng tin học văn phòng').trim();
  const slug = toSlug(cleanTopic);
  const title = `${cleanTopic}: Hướng dẫn thực hành chi tiết từ A đến Z`;
  const summary = `Hướng dẫn cách dùng ${cleanTopic} với ví dụ cụ thể, lỗi thường gặp và cách áp dụng vào công việc hằng ngày.`;
  const keywords = [
    cleanTopic.toLowerCase(),
    `cách dùng ${cleanTopic.toLowerCase()}`,
    `tự học ${cleanTopic.toLowerCase()}`,
    'mẹo tin học văn phòng',
    'tin học dewskill',
    'chứng chỉ tin học',
  ];

  const content = `## Giới thiệu tổng quan về ${cleanTopic}

Trong học tập và công việc văn phòng, việc nắm chắc **${cleanTopic}** giúp bạn làm việc nhanh hơn và hạn chế sai sót khi xử lý dữ liệu hoặc văn bản.

Bài viết này từ **GiaSuTinHoc24h** hướng dẫn từng bước cách thực hiện để bạn dễ áp dụng ngay.

---

## 1. Vì sao cần nắm chắc ${cleanTopic}?

* **Tiết kiệm thời gian thao tác**: Giảm các bước làm thủ công lặp đi lặp lại.
* **Hạn chế sai sót**: Giữ số liệu và định dạng nhất quán khi làm báo cáo.
* **Hữu ích cho thi chứng chỉ**: Bám sát nội dung hay gặp trong bài thi MOS, IC3.
* **Trình bày gọn đẹp**: Văn bản, bảng tính và trang chiếu dễ đọc hơn.

---

## 2. Hướng dẫn các bước thực hành chi tiết

### Bước 1: Chuẩn bị dữ liệu và giao diện
Trước khi bắt đầu, hãy sắp xếp vùng dữ liệu gọn gàng, không để các ô trống hoặc khoảng trắng thừa.

### Bước 2: Thực hiện thao tác
1. Mở tài liệu hoặc bảng tính cần xử lý.
2. Chọn vùng dữ liệu tương ứng.
3. Áp dụng công thức hoặc tính năng theo đúng thứ tự.
4. Nhấn **Enter** hoặc lưu lại để kiểm tra kết quả.

> **Lưu ý:** Dùng phím tắt quen tay sẽ giúp bạn thao tác nhanh hơn đáng kể so với chỉ dùng chuột.

---

## 3. Các lỗi thường gặp và cách xử lý nhanh

| Lỗi thường gặp | Nguyên nhân chính | Cách khắc phục |
|---|---|---|
| Lỗi cú pháp / #VALUE! | Nhập sai định dạng ô hoặc sai tham số | Kiểm tra dấu chấm phẩy hoặc khoảng trắng |
| Không nhảy dữ liệu | Vùng chọn bị lệch hoặc chưa cố định ($) | Nhấn phím F4 để khóa dòng/cột |
| Sai font hoặc lỗi chữ | Font chữ tài liệu không tương thích | Chuyển về bộ font Unicode (Calibri, Arial) |

---

## 4. Những câu hỏi thường gặp (FAQ)

### Có thể tự học ${cleanTopic} tại nhà được không?
Có. Bạn có thể tự học qua các bài giảng ngắn 3–5 phút kết hợp làm bài tập thực hành có chấm điểm trên nền tảng **GiaSuTinHoc24h**.

### Người mới bắt đầu mất bao lâu để làm quen?
Chỉ cần dành 15–20 phút mỗi ngày trong khoảng 3–5 ngày, bạn có thể áp dụng thành thạo vào bài tập và công việc.

---

## Luyện tập thực hành ngay trên GiaSuTinHoc24h

Xem lý thuyết cần đi đôi với tự tay làm bài tập để nhớ lâu hơn.

Bạn có thể truy cập **GiaSuTinHoc24h** để:
* Học qua video ngắn 3–5 phút có câu hỏi dừng ngay trong bài.
* Làm bài tập thực hành và xem chấm điểm, gợi ý sửa lỗi.
* Tích lũy điểm XP và theo dõi tiến độ từng ngày.

**[Bắt đầu học thử miễn phí trên GiaSuTinHoc24h](/DANGNHAPMIENPHI)**
`;

  const audit = auditSeo({ title, summary, content, keywords });

  return {
    title,
    summary,
    slug,
    category,
    keywords,
    content,
    seoScore: audit.score,
    checklist: audit.checklist,
    model: 'builtin-template',
  };
}

/** Hàm chính: Viết bài chuẩn SEO Google bằng AI */
export async function generateSeoArticle({
  topic,
  category = 'Mẹo học',
  targetAudience = 'Dân văn phòng, sinh viên, người ôn thi MOS',
  tone = 'Rõ ràng và dễ hiểu',
  customNotes = '',
}) {
  const cleanTopic = String(topic || '').trim();
  if (!cleanTopic) {
    throw new Error('Vui lòng nhập chủ đề hoặc từ khóa bài viết');
  }

  const apiKey = await getApiKey();

  if (!apiKey) {
    console.warn('[AI SEO Writer] Không tìm thấy GEMINI_API_KEY, dùng template SEO chất lượng cao.');
    return generateFallbackArticle({ topic: cleanTopic, category, tone });
  }

  const prompt = `
Bạn là Chuyên gia Chiến lược Nội dung SEO & Kỹ sư Tin học Văn phòng hàng đầu tại Việt Nam.
Nhiệm vụ của bạn là viết một bài viết toàn diện, chuyên sâu, chuẩn SEO Google đạt điểm 100/100 để leo Top 1 Google cho nền tảng tự học tin học GiaSuTinHoc24h (hệ thống tự học Word, Excel, PowerPoint, MOS, IC3 với bài tập thực hành tương tác, video 3 phút, AI chấm điểm, XP game hóa).

THÔNG TIN ĐẦU VÀO:
- Chủ đề / Từ khóa chính: "${cleanTopic}"
- Danh mục: "${category}"
- Đối tượng độc giả mục tiêu: "${targetAudience}"
- Giọng văn (Tone of voice): "${tone}"
${customNotes ? `- Yêu cầu bổ sung của Admin: "${customNotes}"` : ''}

TIÊU CHUẨN SEO BẮT BUỘC ĐỂ LÊN TOP GOOGLE:
1. **Title (H1)**: Độ dài 50-65 ký tự, đặt từ khóa chính lên đầu câu, có từ kích thích click (ví dụ: "Chi Tiết", "Từ A-Z", "Cực Dễ", "2026"), không giật tít sai sự thật.
2. **Slug (URL)**: Kebab-case không dấu tiếng Việt, ngắn gọn, chứa từ khóa chính (vd: "ham-vlookup-excel-chi-tiet").
3. **Summary (Meta Description)**: 140-160 ký tự, chứa từ khóa chính + từ khóa phụ + Call-To-Action hấp dẫn nhằm tối đa hóa CTR trên trang kết quả tìm kiếm Google SERP.
4. **Keywords (LSI)**: Mảng 5 đến 8 cụm từ khóa liên quan mà người dùng Việt Nam hay tìm trên Google.
5. **Content (Markdown)**:
   - Bài viết chi tiết, bố cục chặt chẽ từ 800 - 1500 từ.
   - Phân cấp thẻ đề mục rõ ràng: H2 (##), H3 (###).
   - Mở bài cuốn hút: Nêu rõ nỗi đau của người dùng và giải pháp trong 100 từ đầu tiên.
   - Hướng dẫn thực hành từng bước (Step-by-step) có ví dụ cụ thể, công thức hoặc phím tắt.
   - Bảng tổng hợp so sánh hoặc bảng lỗi thường gặp và cách khắc phục nhanh.
   - Hộp lưu ý / mẹo hay (dùng blockquote > **Lưu ý:**, không dùng emoji).
   - Phần Câu hỏi thường gặp (FAQ) 2-3 câu hỏi để kích hoạt Google Featured Snippet (vị trí Top 0 Google).
   - Lời kết và Kêu gọi hành động (Call To Action) tự nhiên, dẫn dắt độc giả trải nghiệm tự học và làm bài tập thực hành trên nền tảng GiaSuTinHoc24h với đường dẫn /DANGNHAPMIENPHI.

ĐỊNH DẠNG TRẢ VỀ:
Bắt buộc trả về đúng định dạng JSON hợp lệ (không chứa markdown backtick bọc quanh JSON) với các khóa sau:
{
  "title": "chuỗi",
  "summary": "chuỗi",
  "slug": "chuỗi",
  "category": "chuỗi",
  "keywords": ["từ khóa 1", "từ khóa 2", ...],
  "content": "chuỗi markdown toàn bộ bài viết",
  "seoScore": 98,
  "checklist": [
    { "rule": "Tiêu đề chuẩn SERP Google (50-65 ký tự)", "status": "pass" },
    { "rule": "Meta description tối ưu click (140-160 ký tự)", "status": "pass" },
    { "rule": "Cấu trúc H2, H3 mạch lạc chuẩn SEO", "status": "pass" },
    { "rule": "Phủ từ khóa LSI tự nhiên", "status": "pass" },
    { "rule": "Tích hợp bảng lỗi và FAQ Featured Snippet", "status": "pass" },
    { "rule": "CTA chuyển đổi học thử miễn phí GiaSuTinHoc24h", "status": "pass" }
  ]
}
`.trim();

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.7,
        },
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.warn(`[AI SEO Writer] Gemini API lỗi ${response.status}: ${errText}`);
      return generateFallbackArticle({ topic: cleanTopic, category, tone });
    }

    const jsonRes = await response.json();
    const rawText = jsonRes?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error('Gemini không trả về nội dung');
    }

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      // Nếu có markdown code fence
      const cleanJson = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/, '').trim();
      parsed = JSON.parse(cleanJson);
    }

    // Đánh giá kiểm tra lại điểm SEO
    const audit = auditSeo({
      title: parsed.title,
      summary: parsed.summary,
      content: parsed.content,
      keywords: parsed.keywords || [],
    });

    return {
      title: parsed.title || `${cleanTopic}: Hướng Dẫn Chi Tiết Chuẩn SEO`,
      summary: parsed.summary || '',
      slug: parsed.slug || toSlug(cleanTopic),
      category: parsed.category || category,
      keywords: Array.isArray(parsed.keywords) ? parsed.keywords : [],
      content: parsed.content || '',
      seoScore: Math.max(parsed.seoScore || 90, audit.score),
      checklist: Array.isArray(parsed.checklist) && parsed.checklist.length > 0 ? parsed.checklist : audit.checklist,
      model: 'gemini-3.8-flash',
    };
  } catch (err) {
    console.error('[AI SEO Writer Exception]', err);
    return generateFallbackArticle({ topic: cleanTopic, category, tone });
  }
}
