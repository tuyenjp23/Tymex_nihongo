// Quiz 3 câu cho 12 hội thoại mẫu bắt buộc — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Mỗi câu: question_vi, options [{ja, vi}] (2–4 đáp án), answer = chỉ số đáp án đúng (bắt đầu từ 0), explanation_vi.
const Q = (question_vi, options, answer, explanation_vi) => ({ question_vi, options, answer, explanation_vi });
const O = (ja, vi) => ({ ja, vi });

export const conversationQuizzes = {
  "apology-late": [
    Q("Bạn đến muộn 10 phút. Câu xin lỗi phù hợp nhất với trưởng phòng là?", [O("遅れてすみません。", "Xin lỗi vì đến muộn."), O("遅れてごめん。", "Xin lỗi nha (thân mật)."), O("遅れません。", "Tôi không đến muộn.")], 0, "Với cấp trên nên dùng 「遅れてすみません」; 「ごめん」 là cách nói thân mật, không phù hợp."),
    Q("Câu nào cam kết để không tái diễn?", [O("次から気をつけます。", "Lần sau tôi sẽ chú ý."), O("もう何もできません。", "Tôi không thể làm gì nữa."), O("知りません。", "Tôi không biết.")], 0, "「次から気をつけます」 là lời hứa ngắn gọn, đúng khi xin lỗi."),
    Q("「すみません」 có thể dùng để làm gì?", [O("すみません。", "Xin lỗi, hoặc gọi người khác khi cần."), O("ありがとう。", "Cảm ơn."), O("お願いします。", "Nhờ anh/chị giúp.")], 0, "「すみません」 dùng để xin lỗi; cũng dùng để gọi người khác khi cần."),
  ],
  "progress-report": [
    Q("Muốn nói 'đã làm được 60%', câu nào đúng?", [O("現在、六十パーセントまで進んでいます。", "Hiện đã tiến được 60%."), O("六十パーセントを食べました。", "Tôi đã ăn 60%."), O("六十パーセントが好きです。", "Tôi thích 60%.")], 0, "「〜まで進んでいます」 diễn đạt tiến độ; các câu còn lại sai nghĩa."),
    Q("Có nguy cơ trễ hạn, nên nói thế nào?", [O("遅れそうなので、先にご相談させてください。", "Có thể sẽ trễ, nên xin bàn trước."), O("できません。終わりです。", "Không làm được. Hết rồi."), O("知りません。", "Tôi không biết.")], 0, "Báo sớm rủi ro và xin ý kiến trước là nguyên tắc 報連相."),
    Q("Muốn nói 'đúng kế hoạch', chọn?", [O("予定どおり進んでいます。", "Đang tiến hành đúng kế hoạch."), O("予定を食べました。", "Tôi đã ăn kế hoạch."), O("予定がありません。", "Không có kế hoạch.")], 0, "「予定どおり」 nghĩa là đúng như kế hoạch."),
  ],
  "tel-message-repeat": [
    Q("Không nghe rõ số điện thoại, nên hỏi lại thế nào?", [O("もう一度、お電話番号をお願いできますか。", "Anh/chị vui lòng đọc lại số điện thoại được không ạ?"), O("聞こえません、以上。", "Không nghe thấy, hết."), O("もういいです。", "Thôi được rồi.")], 0, "「もう一度」 + 「お願いできますか」 là cách hỏi lại lịch sự."),
    Q("Muốn nhắc lại nội dung để xác nhận, dùng câu nào?", [O("確認させていただきます。", "Tôi xin xác nhận lại ạ."), O("確認しません。", "Tôi không xác nhận."), O("確認はいいです。", "Không cần xác nhận.")], 0, "「確認させていただきます」 là cách lịch sự để xác nhận lại nội dung."),
    Q("Trong 「田中様」, chữ 「様」 có nghĩa gì?", [O("田中様", "Kính ngữ dùng sau tên khách hoặc người nghe."), O("田中くん", "Hậu tố thân mật, thường dùng cho người nhỏ tuổi hơn."), O("田中ちゃん", "Hậu tố rất thân mật.")], 0, "「様」 là kính ngữ trang trọng, dùng với khách và người bên ngoài; 「くん」 và 「ちゃん」 thân mật hơn."),
  ],
  "rpt-extend-deadline": [
    Q("Cách xin lùi hạn lịch sự là?", [O("期限を延ばしていただけないでしょうか。", "Có thể lùi hạn cho tôi được không ạ?"), O("期限を食べてください。", "Xin hãy ăn hạn chót."), O("期限はもうありません。", "Không còn hạn nữa.")], 0, "「〜ていただけないでしょうか」 là cách xin việc gì đó rất khiêm tốn."),
    Q("Khi xin lùi hạn, cần kèm gì để thuyết phục?", [O("理由と完成予定日をお伝えします。", "Tôi sẽ nêu lý do và ngày dự kiến hoàn thành."), O("何も言いません。", "Tôi không nói gì cả."), O("明日は休みます。", "Ngày mai tôi nghỉ.")], 0, "Có lý do cụ thể và thời điểm dự kiến giúp cấp trên dễ quyết định."),
    Q("Đã biết trước sẽ trễ, nên báo khi nào?", [O("なるべく早く", "Càng sớm càng tốt"), O("締切の当日に", "Ngay trong ngày hạn"), O("提出後に", "Sau khi nộp")], 0, "Báo sớm để cấp trên có thời gian điều chỉnh (nguyên tắc 報連相)."),
  ],
  "meeting-progress": [
    Q("Mở đầu phần báo tiến độ trong họp, câu nào phù hợp?", [O("現状を簡単にご報告します。", "Tôi xin báo ngắn gọn tình hình hiện tại."), O("現状を食べます。", "Tôi sẽ ăn tình hình."), O("現状はありません。", "Không có tình hình.")], 0, "「ご報告します」 là cách mở đầu báo cáo trong họp."),
    Q("Chưa rõ một điểm, nên trả lời thế nào?", [O("その点は確認してからご連絡します。", "Điểm đó tôi sẽ xác nhận rồi liên lạc lại."), O("分かりません、以上です。", "Tôi không biết, hết."), O("何もしません。", "Tôi sẽ không làm gì.")], 0, "Hứa xác nhận và phản hồi lại là cách trả lời lịch sự, không bỏ lửng."),
    Q("Khi điều phối họp, câu nào mời anh Tanaka phát biểu?", [O("田中さん、お願いします。", "Anh Tanaka, mời anh."), O("田中さん、ごめんなさい。", "Anh Tanaka, xin lỗi."), O("田中さん、いただきます。", "Anh Tanaka, xin mời (ăn).")], 0, "「〜さん、お願いします」 là cách mời người khác nói trong cuộc họp."),
  ],
  "phone-take-call": [
    Q("Người gọi hỏi 'Anh Tanaka có ở đó không?' nhưng anh ấy đang ra ngoài. Trả lời lịch sự?", [O("ただいま席を外しております。", "Hiện anh ấy đang rời chỗ ạ."), O("いません、以上。", "Không có, hết."), O("知りません。", "Tôi không biết.")], 0, "「席を外しております」 là cách nói lịch sự khi người cần gặp vắng mặt."),
    Q("Muốn hỏi tên người gọi, nói thế nào?", [O("恐れ入りますが、お名前をお伺いできますか。", "Xin lỗi, cho tôi xin tên anh/chị được không ạ?"), O("名前は？", "Tên gì?"), O("誰ですか。", "Ai vậy?")], 0, "「お伺いできますか」 là cách hỏi lịch sự nhất khi gọi điện."),
    Q("Muốn ghi lại lời nhắn, câu nào?", [O("伝言を承りましょうか。", "Tôi có thể nhận lời nhắn không ạ?"), O("伝言を食べましょうか。", "Chúng ta ăn lời nhắn nhé?"), O("伝言はありません。", "Không có lời nhắn.")], 0, "「承りましょうか」 là cách lịch sự để đề nghị nhận lời nhắn."),
  ],
  "phone-schedule-call": [
    Q("Muốn hẹn lịch làm việc qua điện thoại, câu nào lịch sự?", [O("来週の打ち合わせのお日にちを相談させていただけますか。", "Có thể bàn về ngày họp tuần sau được không ạ?"), O("来週、会いましょう。", "Tuần sau gặp nhé."), O("来週はだめです。", "Tuần sau không được.")], 0, "「相談させていただけますか」 là cách mở đầu hẹn lịch lịch sự."),
    Q("Khách hỏi 'Thứ Năm được không?' nhưng bạn chưa chắc. Trả lời?", [O("少々お待ちいただけますか、確認いたします。", "Xin anh/chị chờ một chút, tôi xác nhận ạ."), O("いいえ、だめです。", "Không, không được."), O("わかりません。", "Tôi không biết.")], 0, "Xin chờ và xác nhận lại là cách xử lý lịch sự khi chưa chắc."),
    Q("Cuối cuộc gọi hẹn lịch, nên nói gì?", [O("では、よろしくお願いいたします。", "Vậy, mong anh/chị giúp đỡ ạ."), O("じゃあね。", "Thôi nhé."), O("さようなら、以上。", "Tạm biệt, hết.")], 0, "Kết thúc bằng lời cảm ơn và mong được giúp đỡ là phép lịch sự."),
  ],
  "leave-request": [
    Q("Xin nghỉ phép với trưởng nhóm, câu mở đầu phù hợp?", [O("来週の金曜日に休暇をいただきたいのですが。", "Tôi muốn xin nghỉ phép thứ Sáu tuần sau ạ."), O("来週の金曜日は休みです。", "Thứ Sáu tuần sau tôi nghỉ."), O("休みを食べます。", "Tôi ăn ngày nghỉ.")], 0, "「いただきたいのですが」 là cách xin phép mềm mại, lịch sự."),
    Q("Muốn nghỉ gấp vì việc riêng, nên làm gì đầu tiên?", [O("すぐに上司へ連絡する。", "Báo ngay cho cấp trên."), O("何も言わず休む。", "Nghỉ mà không nói gì."), O("次の日に言う。", "Nói vào ngày hôm sau.")], 0, "Báo sớm nhất có thể là điều cơ bản khi nghỉ đột xuất."),
    Q("Câu 「お手数をおかけします」 dùng khi nào?", [O("お手数をおかけします。", "Xin lỗi vì đã làm phiền / nhờ vả người khác."), O("おはようございます。", "Chào buổi sáng."), O("ありがとうございました。", "Cảm ơn (đã giúp).")], 0, "Đây là lời xin lỗi lịch sự khi nhờ người khác phải làm thêm việc."),
  ],
  "lunch-invite": [
    Q("Rủ đồng nghiệp đi ăn trưa, câu lịch sự nhất?", [O("よかったら、一緒にお昼どうですか。", "Nếu được thì đi ăn trưa cùng không?"), O("昼飯行くぞ。", "Đi ăn trưa không?"), O("昼ごはんを食べる？", "Ăn cơm trưa không?")], 0, "「よかったら〜どうですか」 là cách rủ nhẹ nhàng, lịch sự."),
    Q("Muốn từ chối khéo lời rủ ăn trưa, nên?", [O("ごめんなさい、今日は弁当があります。", "Xin lỗi, hôm nay tôi có cơm hộp rồi."), O("行かない。", "Không đi."), O("知らない。", "Không biết.")], 0, "Từ chối kèm lý do và lời xin lỗi nhẹ nhàng."),
    Q("Đáp lại 'lần sau đi nhé' một cách tự nhiên?", [O("はい、ぜひ。", "Vâng, nhất định ạ."), O("いいえ、だめ。", "Không, không được."), O("知りません。", "Tôi không biết.")], 0, "「ぜひ」 thể hiện sự đồng ý nhiệt tình."),
  ],
  "nomikai-invite": [
    Q("Hỏi đồng nghiệp có đi tiệc không, cách nói phù hợp?", [O("今週の金曜日、飲み会があるんですが、来られますか。", "Thứ Sáu này có tiệc, anh/chị đến được không ạ?"), O("金曜日に飲みに行くよ。", "Thứ Sáu đi nhậu nhé."), O("飲み会はありません。", "Không có tiệc.")], 0, "「来られますか」 là cách hỏi lịch sự về việc có tham dự hay không."),
    Q("Muốn nhận lời tham gia tiệc công ty, câu nào?", [O("ぜひ参加させてください。", "Xin cho tôi tham gia ạ."), O("参加しません。", "Tôi không tham gia."), O("飲み会は嫌いです。", "Tôi ghét tiệc.")], 0, "「参加させてください」 là cách nhận lời lịch sự và khiêm tốn."),
    Q("Không uống được rượu, nên nói thế nào?", [O("お酒が苦手なので、ソフトドリンクでもいいですか。", "Tôi không uống được rượu, nước ngọt được không ạ?"), O("酒は飲みません、以上。", "Không uống rượu, hết."), O("酒が好きです。", "Tôi thích rượu.")], 0, "Nói rõ lý do và hỏi lựa chọn thay thế là cách lịch sự nhất."),
  ],
  "it-review-comment": [
    Q("Góp ý code nhẹ nhàng, câu nào phù hợp?", [O("この部分、少し読みにくいかもしれません。", "Đoạn này có thể hơi khó đọc."), O("この部分はひどいです。", "Đoạn này tệ quá."), O("直してください。", "Hãy sửa đi.")], 0, "「かもしれません」 làm góp ý nhẹ nhàng, không gây áp lực."),
    Q("Muốn đề xuất đổi tên biến, nói thế nào?", [O("変数名を変えたほうが分かりやすいと思います。", "Đổi tên biến sẽ dễ hiểu hơn, tôi nghĩ vậy."), O("変数名は変です。", "Tên biến kỳ quặc."), O("変えて。", "Đổi đi.")], 0, "「〜ほうが分かりやすいと思います」 là cách đề xuất khiêm tốn."),
    Q("Khi tác giả đã sửa theo góp ý, nên nói?", [O("修正してくれて、ありがとうございます！", "Cảm ơn bạn đã sửa!"), O("まだ直っていません。", "Vẫn chưa sửa."), O("次も直して。", "Lần sau cũng sửa nhé.")], 0, "Cảm ơn khi nhận được sửa đổi giúp không khí review tích cực."),
  ],
  "self-intro": [
    Q("Câu mở đầu giới thiệu bản thân lần đầu gặp mặt?", [O("はじめまして。○○と申します。", "Xin chào, tôi tên là ○○."), O("やあ、俺は○○。", "Chào, tôi là ○○."), O("○○だよ。", "Tôi là ○○ đây.")], 0, "「はじめまして」 và 「申します」 là cách mở đầu lịch sự với người mới gặp."),
    Q("Câu kết thúc phần giới thiệu là?", [O("どうぞよろしくお願いします。", "Mong anh/chị giúp đỡ ạ."), O("もういいです。", "Thôi được rồi."), O("さようなら。", "Tạm biệt.")], 0, "「よろしくお願いします」 là lời kết thường gặp khi giới thiệu."),
    Q("Muốn nói 'Tôi đến từ Việt Nam', chọn?", [O("ベトナムから来ました。", "Tôi đến từ Việt Nam."), O("ベトナムに食べました。", "Tôi đã ăn ở Việt Nam."), O("ベトナムが好きです。", "Tôi thích Việt Nam.")], 0, "「〜から来ました」 diễn đạt nơi đến."),
  ],
};
