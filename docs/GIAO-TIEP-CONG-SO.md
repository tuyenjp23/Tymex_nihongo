# Giao tiếp công sở — cấu trúc và cách thêm bài

Toàn bộ nội dung hiện do AI soạn và **chưa được người bản ngữ rà soát**; ứng dụng gắn nhãn "AI soạn – chưa xác minh".

## Hiện có
- 139 hội thoại, 60 chủ đề, 7 nhóm: `basic` (cơ bản), `horenso` (báo cáo – liên lạc – trao đổi), `meeting` (họp), `comms` (điện thoại, email), `client` (khách hàng), `life` (đời sống công sở), `it` (IT, fintech).
- Quiz có ở 12 hội thoại mẫu. 4 hội thoại chưa gán nhóm (vẫn hiện khi không lọc).

## Các file nguồn (trong `content/src`)
| File | Nội dung |
|---|---|
| `conversations.mjs`, `conversations-batch*.mjs` | Hội thoại |
| `conversation-topics.mjs` | Nhóm và chủ đề: mỗi chủ đề liệt kê `key` các hội thoại |
| `conversation-quizzes.mjs` | Câu quiz theo `key` hội thoại |

Đừng sửa tay `content/seed/*.json`.

## Thêm một bài
1. Thêm hội thoại vào một lô (chép cấu trúc một bài trong `conversations-batch10.mjs`). `key` không được trùng. Furigana viết `{漢字|かんじ}` và phải phủ mọi chữ Hán. Tên công ty dùng trong bài: ナカシマ.
2. Nếu tạo lô mới, nhớ nối vào `build-seed.mjs`.
3. Thêm `key` vào một chủ đề trong `conversation-topics.mjs` (một hội thoại chỉ thuộc một chủ đề).
4. (Tùy chọn) Thêm quiz vào `conversation-quizzes.mjs`; `answer` là chỉ số đáp án đúng, bắt đầu từ 0.
5. Chạy lần lượt:
   ```bash
   npm run build:seed
   npm run seed:sql
   npm run validate:content
   npm test
   ```

Cũng có thể thêm/sửa trong `/admin` (xem [HUONG-DAN-NOI-DUNG.md](HUONG-DAN-NOI-DUNG.md)).

## Luyện nói
Điểm được tính trong `src/lib/speech/score.ts`: chuẩn hóa hai chuỗi (NFKC, katakana → hiragana, bỏ dấu câu và ー), tính dãy con chung dài nhất, so theo cả chữ viết lẫn cách đọc từ furigana và lấy điểm cao hơn. Vì vậy điểm chỉ phản ánh độ giống chữ máy nghe được, không phải phát âm hay ngữ điệu.
