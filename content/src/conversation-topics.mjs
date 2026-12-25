// Nhóm và chủ đề của hội thoại công sở (7 nhóm, mỗi chủ đề gom 2–3 hội thoại cùng tình huống).
// Mỗi phần tử "members" là key của hội thoại (không có tiền tố c-). Hội thoại không nằm trong chủ đề nào vẫn hiện trong danh sách, nhưng không tính vào số chủ đề.
// Nhóm lấy theo bảng 7 nhóm trong NANG-CAP-NIHONGO-COMPASS.md. Build-seed kiểm tra: key tồn tại, không trùng, mỗi chủ đề một nhóm.

export const conversationGroups = ["basic", "horenso", "meeting", "comms", "client", "life", "it"];

export const conversationTopics = [
  // Cơ bản
  { topic: "gioi-thieu-ban-than", title: "Giới thiệu bản thân", group: "basic", members: ["self-intro", "self-intro-team"] },
  { topic: "chao-hoi-ngay-moi", title: "Chào hỏi & ngày đầu đi làm", group: "basic", members: ["morning-greeting", "first-day-greeting", "leave-office"] },
  { topic: "xin-loi-den-muon", title: "Xin lỗi vì đến muộn", group: "basic", members: ["apology-late", "train-delay-arrive"] },
  { topic: "cam-on-dong-nghiep", title: "Cảm ơn cấp trên & đồng nghiệp", group: "basic", members: ["thank-boss", "colleague-thanks"] },
  { topic: "xin-nghi", title: "Xin nghỉ phép & nghỉ ốm", group: "basic", members: ["leave-request", "sick-day-call", "life-halfday-leave"] },
  { topic: "an-trua", title: "Rủ đi ăn trưa", group: "basic", members: ["lunch-invite", "book-table"] },
  { topic: "nho-va-tu-choi", title: "Nhờ vả & từ chối khéo", group: "basic", members: ["request-colleague", "request-ask-favor", "decline-request"] },
  // Báo – liên – tương (報連相)
  { topic: "bao-cao-tien-do", title: "Báo cáo tiến độ", group: "horenso", members: ["progress-report", "report-to-boss", "rpt-weekly-leader"] },
  { topic: "bao-cham-tien-do", title: "Báo chậm tiến độ & xin lùi hạn", group: "horenso", members: ["delay-notice", "rpt-extend-deadline", "rpt-deadline-alternative"] },
  { topic: "bao-su-co", title: "Báo sự cố", group: "horenso", members: ["rpt-incident-first", "rpt-incident-countermeasure"] },
  { topic: "xin-y-kien", title: "Xin ý kiến cấp trên", group: "horenso", members: ["ask-advice", "rpt-consult-small-decision", "rpt-consult-priority"] },
  { topic: "gop-y-huong-dan", title: "Nhận góp ý & hướng dẫn", group: "horenso", members: ["receive-feedback", "life-mentor-check", "life-mentor-procedure"] },
  { topic: "bao-ket-qua", title: "Báo kết quả công việc", group: "horenso", members: ["result-report-done", "result-report-numbers"] },
  { topic: "dieu-chuyen", title: "Điều chuyển phòng ban", group: "horenso", members: ["life-transfer-farewell", "life-transfer-arrival"] },
  { topic: "lam-them-gio", title: "Làm thêm giờ", group: "horenso", members: ["life-overtime-report", "life-overtime-leave-early"] },
  // Họp hành
  { topic: "hop-nhom", title: "Họp nhóm & báo tiến độ trong họp", group: "meeting", members: ["meeting-facilitate", "meeting-progress", "mtg-gentle-progress-check"] },
  { topic: "bien-ban-hop", title: "Biên bản & phân công sau họp", group: "meeting", members: ["meeting-minutes", "mtg-who-is-in-charge", "mtg-recap-decisions"] },
  { topic: "doi-lich-hop", title: "Đổi lịch họp", group: "meeting", members: ["meeting-reschedule", "email-schedule-adjust"] },
  { topic: "chuan-bi-hop", title: "Chuẩn bị tài liệu trước họp", group: "meeting", members: ["mtg-send-materials", "mtg-ask-preread"] },
  { topic: "hoi-y-kien-hop", title: "Hỏi ý kiến & kết thúc họp", group: "meeting", members: ["meeting-ask-opinion", "meeting-closing"] },
  // Điện thoại & email
  { topic: "dien-thoai-nhan-cuoc", title: "Nhận cuộc gọi", group: "comms", members: ["phone-take-call", "tel-busy-hold", "tel-transfer-person"] },
  { topic: "dien-thoai-loi-nhan", title: "Ghi & nhắc lại lời nhắn", group: "comms", members: ["tel-message-take", "tel-message-repeat"] },
  { topic: "hen-lich-dien-thoai", title: "Hẹn lịch qua điện thoại", group: "comms", members: ["phone-schedule-call", "phone-nakashima"] },
  { topic: "goi-nham-so", title: "Gọi nhầm số", group: "comms", members: ["tel-wrong-incoming", "tel-wrong-outgoing"] },
  { topic: "thu-moi-hop", title: "Thư mời họp", group: "comms", members: ["mail-meeting-invite", "mail-meeting-reply"] },
  { topic: "email-bao-gia", title: "Email báo giá", group: "comms", members: ["mail-quote-request", "mail-quote-check"] },
  { topic: "email-xin-loi-tre", title: "Email xin lỗi vì trả lời muộn", group: "comms", members: ["mail-late-reply-apology", "mail-forgotten-talk"] },
  { topic: "email-dinh-kem", title: "Email đính kèm tài liệu", group: "comms", members: ["mail-resend-attachment", "mail-check-received"] },
  { topic: "email-theo-doi", title: "Email hỏi thanh toán & tài liệu", group: "comms", members: ["email-payment-check", "email-request"] },
  // Khách hàng
  { topic: "chao-khach", title: "Tiếp khách đến văn phòng", group: "client", members: ["visitor-reception", "keigo-reception"] },
  { topic: "trao-danh-thiep", title: "Trao danh thiếp & giới thiệu", group: "client", members: ["cust-card-exchange", "cust-introduce-colleagues"] },
  { topic: "hoi-nhu-cau", title: "Hỏi nhu cầu & đề xuất hợp tác", group: "client", members: ["cust-ask-needs", "cust-propose-partnership"] },
  { topic: "gioi-thieu-san-pham", title: "Giới thiệu sản phẩm & theo dõi báo giá", group: "client", members: ["client-product-demo", "client-follow-up-quote"] },
  { topic: "bao-gia-gia-ca", title: "Giải thích báo giá", group: "client", members: ["cust-explain-quote", "cust-explain-price-increase"] },
  { topic: "uu-dai", title: "Giảm giá & ưu đãi thay thế", group: "client", members: ["cust-discount-decline", "cust-discount-alternative"] },
  { topic: "giao-hang", title: "Thời hạn giao hàng", group: "client", members: ["cust-delivery-delay", "cust-delivery-date-ask"] },
  { topic: "khieu-nai", title: "Lắng nghe & xử lý khiếu nại", group: "client", members: ["cust-complaint-listen", "cust-complaint-replace"] },
  { topic: "cam-on-khach", title: "Cảm ơn khách hàng", group: "client", members: ["email-thanks-visit", "cust-thanks-after-meeting", "cust-thanks-referral"] },
  // Đời sống công sở
  { topic: "goi-mon", title: "Gọi món", group: "life", members: ["restaurant-order", "order-food"] },
  { topic: "hoi-duong", title: "Hỏi đường & đi lại", group: "life", members: ["station-directions", "ask-directions"] },
  { topic: "mua-sam", title: "Mua sắm & đổi trả", group: "life", members: ["shopping-price", "return-item", "buy-office-supplies"] },
  { topic: "tiec-cong-ty", title: "Tiệc công ty", group: "life", members: ["nomikai-invite", "life-welcome-greet-newcomer", "life-welcome-pour-drink"] },
  { topic: "ban-be-cuoi-tuan", title: "Bạn bè & cuối tuần", group: "life", members: ["friends-weekend", "life-break-weekend"] },
  { topic: "sinh-nhat-tro-choi", title: "Sinh nhật & trò chơi nhóm", group: "life", members: ["birthday-wish", "life-yearend-game"] },
  { topic: "kham-suc-khoe", title: "Khám sức khỏe & phòng khám", group: "life", members: ["life-health-checkup", "life-clinic-reception", "hospital-reception"] },
  { topic: "thuoc-benh-vien", title: "Thuốc & triệu chứng", group: "life", members: ["life-doctor-symptoms", "life-pharmacy-allergy", "life-pharmacy-side-effect"] },
  { topic: "ngan-hang-hoa-don", title: "Ngân hàng & hóa đơn", group: "life", members: ["life-money-exchange", "life-utility-bill"] },
  { topic: "noi-chuyen-than-mat", title: "Nói chuyện thân mật", group: "life", members: ["casual-contractions", "life-break-food"] },
  { topic: "nghi-giai-lao", title: "Nghỉ giải lao & đi chơi cùng công ty", group: "life", members: ["life-company-trip", "life-coffee-break"] },
  // IT & Fintech
  { topic: "review-code", title: "Review code", group: "it", members: ["it-review-comment", "it-review-reply"] },
  { topic: "bao-loi", title: "Báo lỗi & hỏi thêm thông tin", group: "it", members: ["it-bug-report", "it-bug-inquiry"] },
  { topic: "sprint", title: "Sprint & ước lượng", group: "it", members: ["it-sprint-estimate", "it-sprint-carryover"] },
  { topic: "stand-up", title: "Stand-up hằng ngày", group: "it", members: ["it-standup-daily", "it-standup-blocker"] },
  { topic: "deploy", title: "Deploy & theo dõi sau phát hành", group: "it", members: ["it-deploy-check", "it-deploy-done"] },
  { topic: "dac-ta-thay-doi", title: "Làm rõ đặc tả", group: "it", members: ["it-spec-clarify", "it-spec-email"] },
  { topic: "su-co-he-thong", title: "Sự cố hệ thống", group: "it", members: ["it-incident-alert", "it-incident-client"] },
  { topic: "fin-kyc", title: "Xác minh danh tính (KYC)", group: "it", members: ["fin-kyc-documents", "fin-kyc-reverify"] },
  { topic: "fin-tai-khoan", title: "Mở tài khoản & thẻ", group: "it", members: ["fin-account-form", "fin-account-card"] },
  { topic: "fin-giao-dich", title: "Chuyển tiền & kiểm tra giao dịch", group: "it", members: ["fin-transfer-missing", "fin-transfer-callback"] },
  { topic: "fin-bao-mat", title: "Cảnh báo bảo mật & khóa thẻ", group: "it", members: ["fin-fraud-alert", "fin-card-lost"] },
];
