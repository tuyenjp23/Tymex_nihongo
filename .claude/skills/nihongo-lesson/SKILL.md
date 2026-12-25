---
name: nihongo-lesson
description: Tạo hội thoại tiếng Nhật công sở cho dự án Nihongo Compass (content/src/conversations.mjs), kèm furigana dạng {漢字|かな}, bản dịch tiếng Việt, từ vựng, ngữ pháp, luyện nói và nhánh roleplay. Dùng khi cần thêm chủ đề hoặc hội thoại mới cho repo này.
---

# Nguồn sự thật và quy trình build

- **Sửa ở đây:** `content/src/conversations.mjs` (mảng `conversations`, mỗi phần tử có `key` duy nhất).
- **Không sửa tay:** `content/seed/conversations.json` là file sinh ra. Sau khi sửa nguồn, chạy:
  1. `npm run build:seed`
  2. `npm run seed:sql`
  3. `npm run validate:content`
- CI so khớp seed với bộ sinh (`git diff --exit-code content/seed supabase/seed.sql`), nên quên bước 1–2 là CI đỏ.
- Helper đã có sẵn trong file nguồn: `L(speaker, ja, vi)` cho lượt thoại, `O(ja, vi, fit, feedback_vi, next)` cho lựa chọn roleplay. Dùng lại, đừng viết object thủ công.
- Đầu file có ghi chú nguồn: nội dung AI soạn, chưa có người bản ngữ rà soát. Giữ ghi chú này khi thêm bài mới.

# Quy trình

1. **Nhận đầu vào:** chủ đề, cấp độ gợi ý (`N5`–`N1`), và nhóm.
2. **Chọn `category`** trong danh sách `CONVERSATION_CATEGORIES` ở `src/lib/types.ts`:
   `workplace`, `boss-colleague`, `report-contact`, `request-apology`, `meeting`, `shopping`, `restaurant`, `hospital`, `transport-life`, `friends`, `phone`, `email`, `keigo`, `casual`.
   Nếu nhóm người dùng yêu cầu (ví dụ IT/fintech) chưa có trong danh sách, **dừng lại và hỏi**. Thêm nhóm cần sửa `types.ts`, nhãn `CONVERSATION_CATEGORY_LABELS` và schema, không nằm trong phạm vi skill này.
3. **Viết 2–3 hội thoại** cho mỗi chủ đề, mỗi hội thoại 6–10 lượt thoại. Đúng kính ngữ theo quan hệ (đồng nghiệp, sếp, khách). `politeness` nhận một trong: `casual`, `polite`, `keigo`, `mixed`.
4. **Dựng object theo schema `ConversationSchema`** (`src/lib/schemas.ts`):

```js
{
  key: "morning-greeting",            // duy nhất, chữ thường và gạch ngang; id thành "c-<key>"
  category: "workplace",
  level_hint: "N5",
  title: "Chào buổi sáng ở công ty",   // tối đa 200 ký tự
  context: "Bối cảnh bằng tiếng Việt.",
  goal: "Mục tiêu bằng tiếng Việt.",
  characters: [{ name: "山田", role: "Đồng nghiệp" }],   // 1–6 nhân vật
  politeness: "polite",
  lines: [L("山田", "おはようございます。", "Chào buổi sáng.")],   // 2–60 lượt
  vocab_notes: [{ term: "会議", reading: "かいぎ", meaning_vi: "cuộc họp" }],   // tối đa 30
  grammar_notes: [{ pattern: "〜からです", note_vi: "Giải thích bằng tiếng Việt." }],  // tối đa 20
  alternatives: [{ ja: "...", vi: "...", nuance_vi: "Sắc thái lịch sự/thân mật." }],  // tối đa 12
  other_situations: [{ situation_vi: "Tình huống khác", ja: "...", vi: "..." }],  // tối đa 12
  drills: [{ prompt_vi: "Tiếng Việt", model_ja: "...", hint_vi: "Gợi ý" }],  // tối đa 12
  roleplay: [
    {
      id: "t1",                       // duy nhất trong bài
      npc_ja: "...", npc_vi: "...",
      options: [
        O("...", "...", "best", "Phản hồi bằng tiếng Việt.", "t2"),
        O("...", "...", "poor", "Phản hồi bằng tiếng Việt.", null),
      ],   // 2–5 lựa chọn; fit ∈ best|ok|poor; next phải trỏ tới id có thật hoặc null
    },
  ],   // tối đa 12 lượt
  references: [],                     // {title, url}, tối đa 10
  tags: [],
}
```

5. **Quy tắc furigana:** viết kanji là `{漢字|かな}`, ví dụ `{今日|きょう}`. Furigana chỉ bọc chữ Hán, không bọc kana. Romaji **không lưu** trong dữ liệu; app tự sinh ở lúc hiển thị, nên đừng thêm trường romaji.
6. **Tự kiểm tra trước khi báo xong:**
   - Mọi `{漢字|かな}` có đủ hai phần, cách đọc khớp chữ.
   - `key` không trùng với `key` đã có trong `conversations.mjs`.
   - `roleplay[].options[].next` trỏ tới `id` tồn tại.
   - Chạy đủ ba lệnh build/seed/validate ở trên, không có lỗi.
7. **Báo cáo:** liệt kê `key` mới, file đã sửa, và kết quả ba lệnh.

# Điều skill này chưa làm được

- **Quiz 3–5 câu:** `ConversationSchema` không có trường quiz riêng cho hội thoại. Bảng `questions` chỉ cho `ref_type` là `vocabulary`, `kanji` hoặc `grammar`. Vì vậy, đừng tự bịa trường mới. Báo người dùng để quyết định cách làm trước.
- **Shadowing và podcast:** chưa có trường trong schema. Cần thiết kế riêng.
