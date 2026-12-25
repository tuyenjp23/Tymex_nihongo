# NÂNG CẤP NIHONGO COMPASS – GIAO TIẾP CÔNG SỞ + LUYỆN THI JLPT + GIAO DIỆN PRO

> Tài liệu giao việc cho Claude Code. Đọc toàn bộ trước khi sửa. Làm theo thứ tự các Giai đoạn, báo kế hoạch rồi chờ duyệt, commit sau mỗi bước.

## 0. Quy tắc bắt buộc

1. **Không viết lại từ đầu.** Dự án là Next.js + TypeScript + Tailwind + Supabase (có chế độ local FileStore). Giữ kiến trúc hiện có.
2. Trước khi sửa, đọc: `README.md`, `docs/KIEN-TRUC.md`, `docs/HUONG-DAN-NOI-DUNG.md`, `docs/CAP-NHAT-DU-LIEU.md`, `src/config/*.ts` (theme, navigation, site, dashboard, games), `content/src/*`, `src/lib/*` (SM-2, quiz, validate), `package.json`.
3. **Không sửa tay `content/seed/*.json`.** Viết nội dung trong `content/src`, rồi chạy `npm run build:seed` và `npm run seed:sql`.
4. **Tuân thủ quy tắc nguồn gốc của dự án**: nội dung do AI soạn phải mang nhãn "AI soạn – chưa xác minh", không được đặt "Đã xác minh" khi chưa có người rà soát. Không ghi AI là người xác minh.
5. Sau mỗi giai đoạn chạy: `npm run typecheck && npm test && npm run validate:content`. Giai đoạn có UI thì chạy thêm `npm run test:e2e`. Không được làm hỏng 248 unit test và 31 e2e hiện có (cập nhật test nếu đổi hành vi có chủ đích).
6. Không thêm secret vào client. Không dùng khóa `service_role`.
7. Mọi chữ hiển thị cho người học bằng **tiếng Việt**; nội dung học bằng tiếng Nhật.
8. Hỗ trợ `prefers-reduced-motion`, tương phản WCAG AA (4.5:1), thao tác bàn phím, nhãn aria.

## 1. Mục tiêu sản phẩm

- Người học: người Việt đi làm (đặc biệt công ty Nhật, IT/fintech) và người ôn thi **JLPT** (Kỳ thi năng lực tiếng Nhật, N5–N1).
- Hai trục học:
  - **Giao tiếp công sở**: học theo tình huống, mỗi bài 5–10 phút, có luyện nói.
  - **Luyện thi JLPT**: từ vựng, Kanji, ngữ pháp, đọc, nghe, đề thi thử theo cấp.
- Giao diện chuyên nghiệp, hiện đại, nhất quán, tốt trên điện thoại.

## 2. Thiết kế giao diện (Design System)

### 2.1 Phong cách
"Sakura Sunset": nền kem hồng ấm, gradient tím đêm → hồng anh đào → cam hoàng hôn cho điểm nhấn. Bo góc lớn, bóng đổ mềm, nhiều khoảng trắng, chữ Nhật rõ ràng.

### 2.2 Design tokens
Đưa vào `src/config/theme.ts` làm mặc định (Admin vẫn ghi đè được) và `src/app/globals.css`:

```css
:root{
  --bg:#fff8f5; --surface:#ffffff; --surface-2:#fff1ee;
  --ink:#2a1f2d; --muted:#6f6070; --line:#f1dfe0;
  --primary:#d93b64; --primary-2:#ff8a65; --accent:#3b2f63;
  --success:#15803d; --danger:#dc2626; --warning:#b45309;
  --radius-sm:10px; --radius:16px; --radius-lg:24px;
  --shadow-sm:0 1px 3px rgb(42 31 45 / .08);
  --shadow:0 6px 24px rgb(42 31 45 / .08);
  --grad:linear-gradient(120deg,#3b2f63,#d93b64 60%,#ff8a65);
}
.dark{
  --bg:#15101d; --surface:#201829; --surface-2:#2a2036;
  --ink:#f6eef5; --muted:#b2a4b8; --line:#352a48;
  --primary:#ff6b8f; --accent:#cbb8ff;
}
html{font-family:"Noto Sans JP","Noto Sans",system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
```

Kiểm tra tương phản chữ trên nền; chữ trắng trên gradient phải đạt 4.5:1 (nếu không thì đậm hóa màu gradient).

### 2.3 Font
Dùng `next/font/google`: **Noto Sans JP** (400/500/700) + **Noto Sans** cho tiếng Việt. Không tải font từ CDN lúc chạy.

### 2.4 Component bắt buộc (`src/components/ui/`)
`Button` (primary/secondary/ghost, kích cỡ), `Card`, `Badge` (cấp độ N5–N1, nhãn "AI soạn – chưa xác minh"), `Chip`/`FilterBar`, `ProgressBar`, `Tabs`, `Toggle`, `Modal`, `Toast`, `EmptyState`, `Skeleton`, `Stat`, `SectionHeader`. Tất cả có biến thể sáng/tối, focus ring rõ.

### 2.5 Layout
- Header cố định, blur nền, logo + menu (lấy từ `navigation.ts`), nút chế độ tối, nút tài khoản.
- Trên điện thoại: **thanh điều hướng dưới** 5 mục (Trang chủ, Công sở, Luyện thi, Ôn tập, Tiến độ) + menu "Thêm".
- Container tối đa 1100–1200px, lưới 12 cột, khoảng cách 8px.

### 2.6 Trang chủ (`/`)
1. **Hero** gradient: tiêu đề "Tiếng Nhật giao tiếp cho người đi làm & luyện thi JLPT", hai nút "Học bài hôm nay" và "Xem chủ đề".
2. **Dải thống kê**: chuỗi ngày, số bài đã học, số từ đã nhớ, điểm nói trung bình (đọc từ tiến độ hiện có).
3. **Thẻ "Hôm nay · 5 phút"**: bài gợi ý + thanh tiến độ + thẻ ôn tập SM-2 đến hạn.
4. **Chủ đề nổi bật** (lưới thẻ) và **Lộ trình JLPT** (5 thẻ N5→N1 kèm tiến độ).
5. **Trò chơi** (Kanji Quest, Word Builder… từ `games.ts`).
6. Bố cục các khối vẫn cấu hình được qua `dashboard.ts` / Admin.

### 2.7 Các trang
- `/workplace` – danh sách chủ đề: tìm kiếm, chip lọc theo nhóm/cấp độ, sắp xếp.
- `/workplace/[group]/[slug]` – bài học (xem 4.3).
- `/speaking` – luyện nói theo bộ câu (xem 5).
- `/jlpt` – trung tâm luyện thi (xem 6).
- Giữ các trang hiện có (từ vựng, Kanji, ngữ pháp, quiz, ôn tập, tiến độ), áp design system mới.

## 3. Cấu trúc nội dung

### 3.1 Nhóm chủ đề công sở (7 nhóm, tối thiểu 60 chủ đề, mỗi chủ đề ≥ 2 hội thoại)

| Mã nhóm | Tên | Ví dụ chủ đề |
|---|---|---|
| basic | Cơ bản công sở | chào hỏi, tự giới thiệu, đổi danh thiếp, xin lỗi đi muộn, cảm ơn, hỏi đường, mượn đồ |
| horenso | Báo cáo – liên lạc – thảo luận (ほうれんそう) | báo cáo tiến độ, báo sự cố, xin ý kiến, xác nhận yêu cầu, hỏi lại, xin gia hạn, bàn giao, đề xuất, từ chối khéo |
| meeting | Họp | mở họp, nêu ý kiến, đồng ý/phản đối, tóm tắt, chốt việc, họp online, xin lỗi khi bị ngắt |
| comms | Điện thoại & email | nghe máy, chuyển máy, nhắn lại, gọi khách, hẹn lịch, email xin lỗi/nhờ vả/cảm ơn |
| client | Khách hàng & đối tác | tiếp khách, thuyết trình, đàm phán, báo giá, xử lý khiếu nại, công tác |
| life | Đời sống công sở | xin nghỉ phép/ốm, làm thêm, ăn trưa, nomikai, chuyển bộ phận, xin tăng lương, nghỉ việc, phỏng vấn |
| it | IT & fintech | sprint, review code, báo lỗi, release, giải thích cho khách, bảo mật/KYC, hỗ trợ khách |

### 3.2 Schema bài hội thoại
Kiểm tra schema/validator hiện có trong `src/lib` và **mở rộng** (không tạo song song). Nếu loại "hội thoại" hiện có đã đủ, thêm trường tùy chọn. Cấu trúc mong muốn:

```ts
type WorkplaceLesson = {
  id: string;            // vd "horenso-progress-report-01"
  slug: string;
  group: "basic"|"horenso"|"meeting"|"comms"|"client"|"life"|"it";
  title: { ja: string; vi: string };
  level: "N5"|"N4"|"N3"|"N2"|"N1";
  minutes: number;       // 5-10
  context: string;       // bối cảnh tiếng Việt
  relation: "dong-nghiep"|"cap-tren"|"khach-hang"|"cap-duoi";
  lines: { speaker: string; role?: "me"|"other"; ja: string; furigana: string;
           romaji: string; vi: string; audio?: string }[];
  vocab: { ja: string; reading: string; vi: string }[];
  patterns: { ja: string; vi: string; note?: string }[];
  keigoNote?: string;
  cultureNote?: string;
  quiz: { q: string; options: string[]; answer: number; explain?: string }[];
  // trường nguồn gốc/trạng thái theo quy tắc hiện có của dự án:
  provenance: "ai_generated"; status: "needs_review";
};
```

`furigana` dùng ký hiệu thống nhất, ví dụ `課長[かちょう]、今[いま]よろしいでしょうか。`; viết hàm parser → `<ruby>`. Có test.

### 3.3 Nội dung phải soạn
- **60+ chủ đề công sở**, mỗi chủ đề ≥ 2 hội thoại, 6–10 lượt thoại, đúng kính ngữ theo quan hệ. Soạn theo đợt 10 chủ đề, chạy `validate:content` sau mỗi đợt.
- **12 hội thoại mẫu bắt buộc có** (đã duyệt nội dung): tự giới thiệu; đi muộn; báo cáo tiến độ; hỏi lại khi chưa hiểu; xin gia hạn; trong cuộc họp; nghe điện thoại; hẹn lịch; xin nghỉ phép; ăn trưa với đồng nghiệp; nomikai; review code.
- **Mẫu câu** thường dùng (nhờ vả ～ていただけますか, xin lỗi 申し訳ありません, xác nhận 念のため確認させてください, đồng ý 承知しました/かしこまりました, từ chối khéo, お疲れ様です/お先に失礼します).
- Mỗi bài có quiz 3–5 câu. Từ vựng 6–12 từ.

## 4. Giai đoạn triển khai

### Giai đoạn 1 – Design system và layout
- Cài tokens, font, component `ui/`, header, bottom nav mobile, chế độ tối (lưu lựa chọn, tôn trọng `prefers-color-scheme`).
- Áp dụng cho trang chủ mới (2.6). Cập nhật `theme.ts`, `site.ts`, `dashboard.ts`. Đảm bảo Admin `/admin/appearance` vẫn ghi đè được.
- Test: render e2e trang chủ ở khung desktop và điện thoại; kiểm tra tương phản.

### Giai đoạn 2 – Module Giao tiếp công sở
- Mở rộng schema + validator + FileStore/SupabaseStore (+ migration mới nếu cần, **không sửa migration cũ**; thêm file mới theo thứ tự tên).
- Trang `/workplace`, `/workplace/[group]/[slug]`, form Admin để thêm/sửa, nhập/xuất CSV.
- Trang bài học (4.3).
- Soạn nội dung đợt 1 (12 hội thoại mẫu), sau đó các đợt tiếp theo đến 60+ chủ đề.

### 4.3 Trang bài học
Bố cục 2 cột (1 cột trên điện thoại):
- **Cột trái**: tiêu đề, nhãn cấp độ, thời lượng, nhãn "AI soạn – chưa xác minh", bối cảnh; thanh công tắc **Furigana / Romaji / Tiếng Việt / Ẩn câu (luyện nghe)**; danh sách lượt thoại có avatar người nói, bấm vào câu để chọn và nghe, nút "Phát cả hội thoại" (đọc lần lượt, đổi giọng/tốc độ theo vai nếu có sẵn giọng).
- **Cột phải**: khung **Luyện nói** (câu đang chọn, mic, kết quả tô màu, điểm), thẻ **Từ vựng** (thêm vào ôn tập SM-2), thẻ **Mẫu câu & kính ngữ**, **Quiz nhanh** (tính kết quả và lưu tiến độ).
- Hoàn thành bài → cộng chuỗi ngày, cập nhật tiến độ (localStorage; đồng bộ Supabase qua cơ chế hiện có).

### Giai đoạn 3 – Luyện nói
Xem mục 5.

### Giai đoạn 4 – Luyện thi JLPT
Xem mục 6.

### Giai đoạn 5 – Hoàn thiện
- Âm thanh: giữ Web Speech Synthesis; chọn giọng `ja-JP` tốt nhất có sẵn; cho phép chọn giọng/tốc độ trong Cài đặt.
- PWA: kiểm tra manifest; **chưa** hứa học offline (README nêu rõ chưa có).
- Hiệu năng: giữ ISR 1h cho khu học viên như `vercel.json` hiện có; phân trang các danh sách lớn.
- SEO cơ bản, trang 404 đúng.
- Cập nhật `README.md` (mục tính năng mới, cách thêm bài công sở, mục "Những gì chưa hoàn thiện" cho trung thực) và thêm `docs/GIAO-TIEP-CONG-SO.md`.

## 5. Tính năng luyện nói

Tạo `src/lib/speech/` (logic thuần, có unit test) và `src/components/speaking/SpeakingTrainer.tsx` ("use client").

**Logic (`src/lib/speech/score.ts`):**
- `normalizeJa(s)`: NFKC, đổi katakana → hiragana, bỏ khoảng trắng/dấu câu/ー/〜, hạ chữ thường.
- `compare(target, heard)`: tìm dãy con chung dài nhất (LCS) trên ký tự, trả `{ score: 0-100, marks: {ch, ok|null}[] }`, `score = LCS / max(len target, len heard)`.
- Nâng cấp: nếu bài có `furigana`, **so sánh theo cách đọc hiragana** của câu mẫu (parse từ ký hiệu `漢字[かんじ]`) để giảm lỗi do máy ghi Kanji khác; lấy điểm cao hơn giữa so sánh theo chữ và theo cách đọc.

**Component:**
- Nút: Nghe mẫu, Nghe chậm (rate 0.6), Mic (bắt đầu/dừng), Ẩn câu, Trước/Sau.
- `SpeechRecognition || webkitSpeechRecognition`, `lang="ja-JP"`, `interimResults=true`; xử lý lỗi `not-allowed`, `no-speech`, `audio-capture`, `network` bằng thông báo tiếng Việt.
- Không hỗ trợ (Firefox, Safari cũ): hiện thông báo rõ và vẫn cho phép Nghe mẫu / tự đánh giá "Tôi đã nói được".
- Phản hồi: ≥90 "Tuyệt vời", 70–89 "Khá tốt", <70 "Nghe mẫu rồi thử lại chậm hơn". Tô xanh/đỏ từng ký tự, hiện chuỗi máy nghe được.
- Lưu điểm cao nhất theo `lineId` vào tiến độ hiện có; tính điểm nói trung bình cho trang chủ.
- Ghi chú trên giao diện: nhận giọng nói cần Chrome/Edge, HTTPS hoặc localhost, có thể gửi âm thanh lên máy chủ của trình duyệt; điểm chỉ phản ánh độ giống chữ, **không** đánh giá ngữ điệu.
- Trang `/speaking`: chọn bộ câu (theo nhóm/cấp độ), chế độ "Shadowing" (nghe → nhắc lại), chế độ "Ẩn câu".

**Test:** unit test `normalizeJa`, `compare` (đủ/thiếu/thừa/hiragana-katakana), parser furigana; e2e mock `SpeechRecognition` để kiểm tra luồng.

## 6. Module luyện thi JLPT (Kỳ thi năng lực tiếng Nhật)

Dự án đã có N5–N1, từ vựng, Kanji, ngữ pháp, bộ đề, bài đọc/nghe. Nâng cấp **giao diện và trải nghiệm**, không bịa nội dung "chính thức".

**Trung tâm `/jlpt`:**
- 5 thẻ N5→N1: số từ/Kanji/ngữ pháp/câu hỏi có sẵn, tiến độ, nút "Học", "Luyện đề", "Ôn tập".
- Tab theo kỹ năng: **Từ vựng – Chữ Hán**, **Ngữ pháp**, **Đọc hiểu**, **Nghe**, **Đề thi thử**.
- **Chế độ thi thử**: bộ đề có đồng hồ đếm ngược, đánh dấu câu để xem lại, nộp bài, màn kết quả (đúng/sai theo phần, giải thích, thêm câu sai vào ôn tập SM-2).
- **Kế hoạch học**: người dùng chọn ngày thi và cấp; hệ thống chia nhỏ số từ/Kanji/ngữ pháp theo ngày và hiển thị "Hôm nay cần học".
- Thống kê: điểm theo kỹ năng, câu hay sai, biểu đồ tiến bộ theo tuần (SVG nhẹ, không thêm thư viện nặng nếu không cần).

**Bắt buộc về tính trung thực** (giữ đúng như README):
- Hiển thị cảnh báo: câu hỏi **không phải đề JLPT chính thức**; nội dung AI soạn chưa xác minh.
- Điểm thi thử chỉ là **tỉ lệ đúng thô**; JLPT chấm theo thang điểm quy đổi nên **không** có "điểm JLPT dự đoán".
- JLPT không còn công bố danh sách từ/Kanji/ngữ pháp theo cấp; không tuyên bố "danh sách chuẩn".
- Không sao chép đề thi hay giáo trình có bản quyền; ghi nguồn đúng quy tắc.
- Mở rộng nội dung N4–N1 (hiện rất ít: N5 39 câu, N4 14, N3 10, N2/N1 mỗi cấp 9): bổ sung thêm câu hỏi, bài đọc, bài nghe do AI soạn, đúng nhãn chưa xác minh, mỗi câu có giải thích. Mục tiêu tối thiểu: mỗi cấp ≥ 60 câu hỏi và ≥ 5 bài đọc ngắn.

## 7. Quy ước code

- TypeScript strict, không `any` trừ khi bọc API trình duyệt chưa có kiểu (khai báo `type SpeechRecognitionLike` trong `src/lib/speech/types.ts`).
- Component client chỉ khi cần ("use client"); trang nội dung dùng Server Components.
- Tailwind: dùng biến CSS trong `globals.css` qua `theme.extend.colors` (hoặc `@theme` nếu Tailwind v4 — kiểm tra phiên bản trong `package.json` và `postcss.config.mjs`).
- Tên file/folder theo quy ước dự án hiện có. Không thêm thư viện nặng; cần thêm thì hỏi trước.
- Commit nhỏ, thông điệp tiếng Việt rõ ràng, ví dụ `feat(workplace): thêm trang bài học và luyện nói`.

## 8. Tiêu chí hoàn thành

- [ ] Giao diện mới áp dụng toàn site, sáng/tối, responsive, bottom nav trên điện thoại.
- [ ] Trang chủ đúng mục 2.6; Admin vẫn đổi theme/menu được.
- [ ] `/workplace` có ≥ 60 chủ đề, ≥ 2 hội thoại mỗi chủ đề, qua `validate:content`.
- [ ] Trang bài học: furigana/romaji/dịch/ẩn câu, nghe mẫu, luyện nói, từ vựng → SM-2, quiz.
- [ ] `/speaking` hoạt động trên Chrome/Edge, có phương án dự phòng khi không hỗ trợ.
- [ ] `/jlpt` có thi thử có đồng hồ, kế hoạch học, kết quả theo kỹ năng, cảnh báo trung thực.
- [ ] `npm run typecheck`, `npm test`, `npm run validate:content`, `npm run build`, `npm run test:e2e` đều qua.
- [ ] README và docs cập nhật; nêu rõ phần chưa kiểm chứng (Supabase thật, Safari/Firefox, trình đọc màn hình).

## 9. Cách báo cáo

Sau mỗi giai đoạn: liệt kê file đã tạo/sửa, lệnh đã chạy và kết quả, những gì chưa làm được và vì sao. Gặp quyết định ảnh hưởng kiến trúc (đổi schema, thêm thư viện, thêm migration) thì **dừng và hỏi** trước khi làm.

## Phụ lục A – Mẫu hội thoại (dùng làm chuẩn định dạng)

```json
{
  "id": "horenso-progress-report-01",
  "slug": "bao-cao-tien-do",
  "group": "horenso",
  "title": { "ja": "進捗報告", "vi": "Báo cáo tiến độ" },
  "level": "N4",
  "minutes": 6,
  "context": "Bạn báo cáo tiến độ dự án cho trưởng phòng.",
  "relation": "cap-tren",
  "lines": [
    { "speaker": "あなた", "role": "me", "ja": "課長、今よろしいでしょうか。",
      "furigana": "課長[かちょう]、今[いま]よろしいでしょうか。",
      "romaji": "Kachō, ima yoroshii deshō ka.", "vi": "Trưởng phòng, giờ có tiện không ạ?" },
    { "speaker": "課長", "role": "other", "ja": "どうぞ。",
      "furigana": "どうぞ。", "romaji": "Dōzo.", "vi": "Mời cậu." },
    { "speaker": "あなた", "role": "me", "ja": "A案件の進捗をご報告します。",
      "furigana": "A案件[あんけん]の進捗[しんちょく]をご報告[ほうこく]します。",
      "romaji": "A anken no shinchoku o gohōkoku shimasu.", "vi": "Tôi xin báo cáo tiến độ dự án A." },
    { "speaker": "あなた", "role": "me", "ja": "現在、七割が完了しています。",
      "furigana": "現在[げんざい]、七割[ななわり]が完了[かんりょう]しています。",
      "romaji": "Genzai, nanawari ga kanryō shite imasu.", "vi": "Hiện đã hoàn thành 70%." },
    { "speaker": "課長", "role": "other", "ja": "問題はありませんか。",
      "furigana": "問題[もんだい]はありませんか。", "romaji": "Mondai wa arimasen ka.", "vi": "Có vấn đề gì không?" },
    { "speaker": "あなた", "role": "me", "ja": "エラーが一件ありますが、今日中に対応します。",
      "furigana": "エラーが一件[いっけん]ありますが、今日中[きょうじゅう]に対応[たいおう]します。",
      "romaji": "Erā ga ikken arimasu ga, kyōjū ni taiō shimasu.", "vi": "Có 1 lỗi nhưng tôi sẽ xử lý trong hôm nay." }
  ],
  "vocab": [
    { "ja": "進捗", "reading": "しんちょく", "vi": "tiến độ" },
    { "ja": "完了", "reading": "かんりょう", "vi": "hoàn thành" },
    { "ja": "対応", "reading": "たいおう", "vi": "xử lý, ứng phó" }
  ],
  "patterns": [
    { "ja": "～をご報告します", "vi": "Tôi xin báo cáo ～", "note": "Khiêm nhường ngữ (ご＋danh từ＋します)." }
  ],
  "keigoNote": "Với cấp trên dùng よろしいでしょうか thay cho いいですか.",
  "quiz": [
    { "q": "「ご報告します」nghĩa là gì?", "options": ["Tôi xin báo cáo", "Tôi xin nghỉ", "Tôi xin cảm ơn"], "answer": 0 }
  ],
  "provenance": "ai_generated",
  "status": "needs_review"
}
```

## Phụ lục B – Mã tham chiếu: `src/lib/speech/score.ts`

```ts
export const normalizeJa = (s: string) =>
  s.normalize("NFKC")
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s、。，．,.!?！？「」『』ー〜~]/g, "")
    .toLowerCase();

export type Mark = { ch: string; ok: boolean | null };

function lcsHit(a: string[], b: string[]) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Array<boolean>(a.length).fill(false);
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { hit[i] = true; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  return { hit, len: dp[0][0] };
}

export function compare(target: string, heard: string): { score: number; marks: Mark[] } {
  const t = [...normalizeJa(target)];
  const g = [...normalizeJa(heard)];
  const { hit, len } = lcsHit(t, g);
  const score = Math.round((len / Math.max(t.length, g.length, 1)) * 100);
  let k = 0;
  const marks = [...target.normalize("NFKC")].map((ch) =>
    normalizeJa(ch) === "" ? { ch, ok: null } : { ch, ok: hit[k++] });
  return { score, marks };
}

export const readingOf = (furigana: string) =>
  furigana.replace(/[^\[\]\s、。]+\[([^\]]+)\]/g, "$1");
```

## Phụ lục C – Mã tham chiếu: `src/lib/furigana.ts`

```ts
export type Seg = { base: string; rt?: string };
export function parseFurigana(s: string): Seg[] {
  const out: Seg[] = [];
  const re = /([^\[\]]*?)\[([^\]]+)\]|([^\[\]]+)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    if (m[2]) {
      const m2 = /^(.*?)([\u4e00-\u9fff々〇]+)$/.exec(m[1]);
      if (m2 && m2[1]) out.push({ base: m2[1] });
      out.push({ base: m2 ? m2[2] : m[1], rt: m[2] });
    } else if (m[3]) out.push({ base: m[3] });
  }
  return out;
}
```
(Viết test cho các trường hợp: câu thuần kana, nhiều Kanji liên tiếp, Kanji xen kana, chữ Latin như "A案件".)

## Phụ lục D – Component `SpeakingTrainer` (tham chiếu giao diện)
Lấy logic từ Phụ lục B, bọc `SpeechRecognition` bằng hook `useSpeechRecognition()` trong `src/lib/speech/useSpeechRecognition.ts` (trả `{supported, listening, transcript, final, error, start, stop}`) để dễ mock khi test. Nút mic tròn 76px, gradient chủ đạo, hiệu ứng xung khi đang ghi (tắt khi `prefers-reduced-motion`). Kết quả tô màu: đúng `text-[--success]`, sai `text-[--danger] underline`.
