// Lô hội thoại 3 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch3 = [
  {
    key: "visitor-reception",
    category: "keigo",
    level_hint: "N3",
    title: "Tiếp khách đến văn phòng",
    context: "Buổi sáng ở ナカシマ. Khách hàng Nakamura đến gặp trưởng phòng Yamada và được lễ tân tiếp đón.",
    goal: "Tiếp đón khách bằng kính ngữ, xác nhận hẹn và mời khách đợi ở phòng tiếp khách.",
    characters: [
      { name: "受付", role: "Lễ tân" },
      { name: "中村", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("受付", "いらっしゃいませ。{本日|ほんじつ}はどちらさまでしょうか。", "Xin chào quý khách. Hôm nay quý khách đến gặp ai ạ?"),
      L("中村", "{株式会社|かぶしきがいしゃ}{東京|とうきょう}{商事|しょうじ}の{中村|なかむら}と{申|もう}します。{山田|やまだ}{部長|ぶちょう}と{十時|じゅうじ}にお{約束|やくそく}をしております。", "Tôi là Nakamura của Công ty TNHH Thương mại Tokyo. Tôi có hẹn với trưởng phòng Yamada lúc 10 giờ."),
      L("受付", "{中村|なかむら}{様|さま}、お{待|ま}ちしておりました。{少|すこ}しお{待|ま}ちください。", "Anh Nakamura, chúng tôi đã chờ anh. Xin vui lòng đợi một chút."),
      L("受付", "{山田|やまだ}に{確認|かくにん}いたします。こちらの{応接室|おうせつしつ}でお{待|ま}ちいただけますか。", "Tôi sẽ xác nhận với anh Yamada. Xin anh vui lòng đợi ở phòng tiếp khách này."),
      L("中村", "ありがとうございます。", "Cảm ơn cô."),
    ],
    vocab_notes: [
      { term: "お約束", reading: "おやくそく", meaning_vi: "cuộc hẹn" },
      { term: "応接室", reading: "おうせつしつ", meaning_vi: "phòng tiếp khách" },
      { term: "確認", reading: "かくにん", meaning_vi: "xác nhận" },
      { term: "来客", reading: "らいきゃく", meaning_vi: "khách đến" },
    ],
    grammar_notes: [
      { pattern: "〜ております（お待ちしておりました）", note_vi: "Dạng khiêm nhường khi nói về hành động của mình với khách." },
      { pattern: "〜いただけますか", note_vi: "Đề nghị khách làm việc gì một cách rất lịch sự." },
    ],
    alternatives: [
      { ja: "{本日|ほんじつ}はどのようなご{用件|ようけん}でいらっしゃいましたか。", vi: "Hôm nay quý khách đến có việc gì ạ?", nuance_vi: "Hỏi lý do đến, lịch sự hơn khi khách chưa nói rõ." },
    ],
    other_situations: [
      { situation_vi: "Mời khách vào phòng tiếp khách", ja: "どうぞ、こちらへお{入|はい}りください。", vi: "Mời quý khách vào lối này." },
    ],
    drills: [
      { prompt_vi: "Chào khách và hỏi khách gặp ai", model_ja: "いらっしゃいませ。{本日|ほんじつ}はどちらさまでしょうか。", hint_vi: "Mở đầu bằng いらっしゃいませ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{本日|ほんじつ}はどちらさまでしょうか。", npc_vi: "Hôm nay quý khách đến gặp ai ạ?",
        options: [
          O("{東京|とうきょう}{商事|しょうじ}の{中村|なかむら}と{申|もう}します。{山田|やまだ}{部長|ぶちょう}と{十時|じゅうじ}に{約束|やくそく}があります。", "Tôi là Nakamura của Tokyo Shoji. Tôi có hẹn với trưởng phòng Yamada lúc 10 giờ.", "best", "Giới thiệu đầy đủ công ty, tên và cuộc hẹn, lễ tân dễ xác nhận.", null),
          O("{山田|やまだ}に{会|あ}いに{来|き}ました。", "Tôi đến gặp anh Yamada.", "poor", "Thiếu tên công ty và tên mình, lễ tân khó xác nhận; nên giới thiệu đầy đủ.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "email-schedule-adjust",
    category: "email",
    level_hint: "N4",
    title: "Soạn email điều chỉnh lịch họp",
    context: "Nguyễn soạn email hỏi lịch họp với khách hàng cho tuần sau và nhờ trưởng nhóm Tanaka xem trước.",
    goal: "Soạn email hẹn lịch có đưa nhiều ngày ứng viên, nêu hạn trả lời và xác nhận lại trước khi gửi.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{田中|たなか}さん、{来週|らいしゅう}の{打|う}ち{合|あ}わせの{日程|にってい}を{調整|ちょうせい}するメールを{送|おく}りたいのですが、{見|み}ていただけますか。", "Anh Tanaka, tôi muốn gửi email điều chỉnh lịch buổi họp tuần sau, anh xem giúp tôi được không ạ?"),
      L("田中", "いいですね。{候補日|こうほび}は{何日|なんにち}を{入|い}れましたか。", "Được đấy. Em đưa những ngày nào làm ứng viên?"),
      L("グエン", "{十五日|じゅうごにち}の{午後|ごご}と、{十六日|じゅうろくにち}の{午前|ごぜん}です。", "Chiều ngày 15 và sáng ngày 16 ạ."),
      L("田中", "では、{相手|あいて}の{都合|つごう}を{伺|うかが}う{文|ぶん}を{入|い}れてください。{返信|へんしん}の{期限|きげん}も{書|か}いておくと{親切|しんせつ}です。", "Vậy, em thêm câu hỏi về thời gian rảnh của đối tác. Ghi thêm hạn trả lời thì sẽ chu đáo hơn."),
      L("グエン", "わかりました。{送信前|そうしんまえ}に、もう{一度|いちど}{確認|かくにん}します。", "Vâng ạ. Trước khi gửi em sẽ kiểm tra lại một lần nữa."),
    ],
    vocab_notes: [
      { term: "候補日", reading: "こうほび", meaning_vi: "ngày ứng viên, ngày đề xuất" },
      { term: "日程調整", reading: "にっていちょうせい", meaning_vi: "điều chỉnh lịch" },
      { term: "返信", reading: "へんしん", meaning_vi: "trả lời (email)" },
      { term: "期限", reading: "きげん", meaning_vi: "hạn chót" },
    ],
    grammar_notes: [
      { pattern: "〜ておくと親切です", note_vi: "Làm trước một việc để người nhận tiện hơn." },
      { pattern: "〜たいのですが", note_vi: "Nói mong muốn làm việc gì một cách nhẹ nhàng." },
    ],
    alternatives: [
      { ja: "{下記|かき}の{日程|にってい}で、ご{都合|つごう}のよい{日|ひ}を{教|おし}えていただけますでしょうか。", vi: "Trong các ngày dưới đây, anh/chị cho tôi biết ngày nào thuận tiện ạ?", nuance_vi: "Trang trọng, dùng khi gửi email cho khách hàng." },
    ],
    other_situations: [
      { situation_vi: "Nhắc hạn trả lời trong email", ja: "お{手|て}{数|すう}ですが、{金曜日|きんようび}までにご{返信|へんしん}いただけますと{幸|さいわ}いです。", vi: "Làm phiền anh/chị, nếu có thể phản hồi trước thứ sáu thì chúng tôi rất mừng." },
    ],
    drills: [
      { prompt_vi: "Nêu hạn trả lời trong email", model_ja: "{返信|へんしん}の{期限|きげん}は{金曜日|きんようび}までにお{願|ねが}いできますか。", hint_vi: "Đặt hạn ở cuối email, nói nhẹ nhàng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{相手|あいて}の{都合|つごう}は{書|か}きましたか。", npc_vi: "Em đã ghi thời gian rảnh của đối tác chưa?",
        options: [
          O("はい、{候補日|こうほび}と{返信|へんしん}の{期限|きげん}を{書|か}きました。", "Vâng, em đã ghi ngày đề xuất và hạn trả lời ạ.", "best", "Đầy đủ thông tin, sẵn sàng gửi.", null),
          O("まだです。{後|あと}で{考|かんが}えます。", "Chưa ạ. Em sẽ nghĩ sau.", "poor", "Trì hoãn khiến lịch dễ trễ; nên soạn xong trước rồi gửi.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "email-payment-check",
    category: "email",
    level_hint: "N3",
    title: "Hỏi tình trạng thanh toán hóa đơn",
    context: "Nguyễn cần xác nhận hóa đơn tháng trước đã được chuyển khoản chưa, nên hỏi bộ phận kế toán.",
    goal: "Hỏi về thanh toán một cách nhẹ nhàng, không trách móc, và nhờ báo lại khi đã hoàn tất.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Nhân viên kế toán" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、{先月|せんげつ}の{請求書|せいきゅうしょ}の{支払|しはら}いが、まだ{確認|かくにん}できていないようなのですが。", "Chị Sato, hình như em chưa xác nhận được thanh toán hóa đơn tháng trước."),
      L("佐藤", "あ、すみません。{振込|ふりこみ}は{今日|きょう}の{午後|ごご}に{完了|かんりょう}する{予定|よてい}です。", "Ồ, xin lỗi. Việc chuyển khoản dự kiến xong chiều nay."),
      L("グエン", "わかりました。{念|ねん}のため、{振込|ふりこみ}{完了|かんりょう}の{連絡|れんらく}をいただけますか。", "Vâng ạ. Để chắc chắn, chị báo cho em khi chuyển khoản xong được không ạ?"),
      L("佐藤", "はい、{完了|かんりょう}したら、メールでお{知|し}らせします。", "Vâng, xong em sẽ báo bằng email."),
    ],
    vocab_notes: [
      { term: "請求書", reading: "せいきゅうしょ", meaning_vi: "hóa đơn yêu cầu thanh toán" },
      { term: "支払い", reading: "しはらい", meaning_vi: "thanh toán" },
      { term: "振込", reading: "ふりこみ", meaning_vi: "chuyển khoản" },
      { term: "完了", reading: "かんりょう", meaning_vi: "hoàn tất" },
    ],
    grammar_notes: [
      { pattern: "〜ようなのですが", note_vi: "Nói phán đoán của mình một cách nhẹ nhàng, không khẳng định." },
      { pattern: "〜たら", note_vi: "Nói điều sẽ làm sau khi một việc hoàn tất." },
    ],
    alternatives: [
      { ja: "{恐|おそ}れ{入|い}りますが、{先月|せんげつ}の{請求書|せいきゅうしょ}の{支払|しはら}い{状況|じょうきょう}をご{確認|かくにん}いただけますでしょうか。", vi: "Xin lỗi làm phiền, anh/chị có thể kiểm tra tình trạng thanh toán hóa đơn tháng trước giúp tôi không ạ?", nuance_vi: "Trang trọng, dùng khi viết cho bộ phận khác hoặc khách hàng." },
    ],
    other_situations: [
      { situation_vi: "Nhắc khách hàng thanh toán", ja: "お{忙|いそが}しいところ{恐|おそ}れ{入|い}りますが、ご{入金|にゅうきん}の{確認|かくにん}をお{願|ねが}いできますと{幸|さいわ}いです。", vi: "Xin lỗi vì làm phiền khi anh/chị đang bận, nếu có thể xác nhận khoản thanh toán thì chúng tôi rất mừng." },
    ],
    drills: [
      { prompt_vi: "Hỏi xác nhận thanh toán nhẹ nhàng", model_ja: "{請求書|せいきゅうしょ}の{支払|しはら}いが{確認|かくにん}できていないようなのですが。", hint_vi: "Dùng 〜ようなのですが để không trách móc." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "はい、どうしましたか。", npc_vi: "Vâng, có chuyện gì vậy?",
        options: [
          O("{請求書|せいきゅうしょ}の{支払|しはら}いについて、{念|ねん}のため{確認|かくにん}させてください。", "Về thanh toán hóa đơn, cho tôi xác nhận lại một chút ạ.", "best", "Nói việc cần hỏi nhẹ nhàng, rõ ràng.", null),
          O("まだ{払|はら}ってないんですか。", "Chưa trả à?", "poor", "Nghe trách móc, dễ làm mất lòng người nghe.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "decline-request",
    category: "request-apology",
    level_hint: "N3",
    title: "Từ chối nhờ vả một cách khéo léo",
    context: "Đồng nghiệp Suzuki nhờ Yamada dịch tài liệu gấp, nhưng Yamada đang có việc khác nên phải từ chối khéo.",
    goal: "Từ chối lời nhờ vả một cách lịch sự, đưa phương án thay thế.",
    characters: [
      { name: "鈴木", role: "Đồng nghiệp" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("鈴木", "{山田|やまだ}さん、{明日|あした}の{資料|しりょう}の{翻訳|ほんやく}を{手伝|てつだ}っていただけませんか。", "Anh Yamada, anh giúp tôi dịch tài liệu cho ngày mai được không ạ?"),
      L("山田", "{申|もう}し{訳|わけ}ありません。{明日|あした}は{別|べつ}の{案件|あんけん}で{手|て}が{離|はな}せないんです。", "Tôi xin lỗi. Ngày mai tôi đang bận một việc khác nên không rời tay được."),
      L("鈴木", "そうですか。{困|こま}りましたね。", "Vậy à. Khó quá nhỉ."),
      L("山田", "{代|か}わりに、{今日|きょう}の{夕方|ゆうがた}までなら{少|すこ}し{見|み}られますが、いかがでしょうか。", "Thay vào đó, đến chiều nay thì tôi xem được một chút, anh thấy sao ạ?"),
      L("鈴木", "{助|たす}かります。では、{夕方|ゆうがた}にお{願|ねが}いします。", "Đỡ quá. Vậy chiều nay nhờ anh nhé."),
    ],
    vocab_notes: [
      { term: "翻訳", reading: "ほんやく", meaning_vi: "dịch thuật" },
      { term: "案件", reading: "あんけん", meaning_vi: "hạng mục công việc" },
      { term: "手が離せない", reading: "てがはなせない", meaning_vi: "không rảnh tay, đang bận" },
      { term: "代わりに", reading: "かわりに", meaning_vi: "thay vì, thay cho" },
    ],
    grammar_notes: [
      { pattern: "〜ならば（〜までなら）", note_vi: "Đưa ra điều kiện có thể làm được trong phạm vi nhất định." },
      { pattern: "〜ていただけませんか", note_vi: "Nhờ người khác một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{申|もう}し{訳|わけ}ございませんが、{本日|ほんじつ}は{別件|べっけん}のため、お{引|ひ}き{受|う}けできかねます。", vi: "Thành thật xin lỗi, hôm nay tôi có việc khác nên không thể nhận việc này.", nuance_vi: "Trang trọng, dùng khi từ chối cấp trên hoặc khách." },
    ],
    other_situations: [
      { situation_vi: "Từ chối lời mời tham gia dự án", ja: "お{誘|さそ}いありがとうございます。{残念|ざんねん}ですが、{今回|こんかい}は{見送|みおく}らせていただきます。", vi: "Cảm ơn lời mời. Tiếc quá, lần này tôi xin phép không tham gia." },
    ],
    drills: [
      { prompt_vi: "Từ chối khéo khi bị nhờ", model_ja: "{申|もう}し{訳|わけ}ありませんが、{別|べつ}の{件|けん}で{手|て}が{離|はな}せないんです。", hint_vi: "Xin lỗi trước, nêu lý do ngắn gọn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{明日|あした}の{資料|しりょう}、{手伝|てつだ}ってもらえませんか。", npc_vi: "Anh giúp tôi tài liệu ngày mai được không?",
        options: [
          O("{申|もう}し{訳|わけ}ありません。{今日|きょう}の{夕方|ゆうがた}まででしたら{少|すこ}し{手伝|てつだ}えます。", "Tôi xin lỗi. Đến chiều nay thì tôi giúp được một chút.", "best", "Từ chối lịch sự và đưa phương án thay thế.", null),
          O("{無理|むり}です。", "Không được.", "poor", "Từ chối cụt lủn, không có lý do hay phương án thay thế.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "receive-feedback",
    category: "boss-colleague",
    level_hint: "N3",
    title: "Nhận góp ý của trưởng phòng",
    context: "Trưởng phòng Yamada nhận xét báo cáo của Nguyễn nên đặt kết luận lên đầu. Nguyễn tiếp thu và hứa sửa.",
    goal: "Nhận góp ý từ cấp trên một cách tiếp thu, xin lỗi đúng mức và cam kết sửa.",
    characters: [
      { name: "部長", role: "Trưởng phòng" },
      { name: "グエン", role: "Nhân viên" },
    ],
    politeness: "mixed",
    lines: [
      L("部長", "グエンさん、{少|すこ}しいいかな。", "Nguyễn, có chút chuyện nhé."),
      L("グエン", "はい、{何|なん}でしょうか。", "Vâng, có việc gì ạ?"),
      L("部長", "この{報告書|ほうこくしょ}、{結論|けつろん}が{最後|さいご}に{書|か}いてあるけど、{最初|さいしょ}に{書|か}いたほうが{読|よ}みやすいよ。", "Báo cáo này, kết luận lại viết ở cuối. Viết lên đầu sẽ dễ đọc hơn đấy."),
      L("グエン", "{申|もう}し{訳|わけ}ありません。{次|つぎ}から{結論|けつろん}を{先|さき}に{書|か}くようにします。", "Tôi xin lỗi. Từ lần sau tôi sẽ viết kết luận lên trước."),
      L("部長", "うん。{次|つぎ}の{資料|しりょう}で{試|ため}してみてください。", "Ừ. Thử làm vậy với tài liệu lần sau nhé."),
    ],
    vocab_notes: [
      { term: "報告書", reading: "ほうこくしょ", meaning_vi: "báo cáo" },
      { term: "結論を先に", reading: "けつろんをさきに", meaning_vi: "nêu kết luận trước" },
      { term: "読みやすい", reading: "よみやすい", meaning_vi: "dễ đọc" },
      { term: "試す", reading: "ためす", meaning_vi: "thử" },
    ],
    grammar_notes: [
      { pattern: "〜たほうがいい", note_vi: "Gợi ý nên làm việc gì tốt hơn." },
      { pattern: "〜ようにします", note_vi: "Cam kết sẽ cố làm theo một cách nhất định." },
    ],
    alternatives: [
      { ja: "{貴重|きちょう}なご{意見|いけん}をありがとうございます。{次回|じかい}から{結論|けつろん}を{先|さき}に{記|しる}すよう{改|あらた}めます。", vi: "Cảm ơn anh đã góp ý quý báu. Lần sau tôi sẽ sửa để nêu kết luận trước.", nuance_vi: "Trang trọng, hợp với cấp trên cao hơn." },
    ],
    other_situations: [
      { situation_vi: "Xin ý kiến thêm sau khi được góp ý", ja: "{差|さ}し{支|つか}えなければ、{具体的|ぐたいてき}にどこを{直|なお}せばよいか{教|おし}えていただけますか。", vi: "Nếu tiện, anh có thể chỉ cụ thể chỗ nào cần sửa không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nhận góp ý và hứa sửa", model_ja: "{申|もう}し{訳|わけ}ありません。{次|つぎ}から{気|き}をつけます。", hint_vi: "Nhận góp ý, rồi nêu cam kết." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{結論|けつろん}を{先|さき}に{書|か}いたほうが{読|よ}みやすいよ。", npc_vi: "Viết kết luận lên trước sẽ dễ đọc hơn đấy.",
        options: [
          O("{申|もう}し{訳|わけ}ありません。{次|つぎ}から{気|き}をつけます。", "Tôi xin lỗi. Từ nay tôi sẽ chú ý.", "best", "Tiếp thu và cam kết cụ thể.", null),
          O("でも、{前|まえ}から{同|おな}じ{書|か}き{方|かた}です。", "Nhưng em vẫn viết theo cách này từ trước đến giờ.", "poor", "Cãi lại khi vừa bị góp ý là điều nên tránh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "ask-advice",
    category: "report-contact",
    level_hint: "N4",
    title: "Xin ý kiến cấp trên về khách hàng",
    context: "Khách hàng yêu cầu giảm giá vượt mức cho phép. Nguyễn hỏi trưởng nhóm Suzuki cách xử lý.",
    goal: "Trình bày vấn đề ngắn gọn, hỏi ý kiến cấp trên và nêu phương án của mình.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "鈴木", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{鈴木|すずき}さん、{今|いま}、お{時間|じかん}を{少|すこ}しいただいてもよろしいでしょうか。", "Anh Suzuki, bây giờ anh có thể dành cho em chút thời gian được không ạ?"),
      L("鈴木", "いいですよ。どうしましたか。", "Được chứ. Có chuyện gì vậy?"),
      L("グエン", "お{客|きゃく}{様|さま}から{値引|ねび}きを{求|もと}められていて、どう{対応|たいおう}すればいいか{迷|まよ}っています。", "Khách hàng đang yêu cầu giảm giá, em đang phân vân nên xử lý thế nào."),
      L("鈴木", "まず、{上限|じょうげん}は{決|き}まっていますか。{決|き}まっている{範囲|はんい}で{提案|ていあん}するのが{基本|きほん}です。", "Trước hết, mức giảm tối đa đã được quy định chưa? Thường thì đề xuất trong phạm vi đã quy định."),
      L("グエン", "{上限|じょうげん}は{五|ご}%です。{五|ご}%の{中|なか}で{何|なに}ができるか、{考|かんが}えてみます。", "Mức tối đa là 5%. Em sẽ thử nghĩ xem trong 5% đó có thể làm được gì."),
      L("鈴木", "いいと{思|おも}います。{一人|ひとり}で{抱|かか}えず、{困|こま}ったらまた{相談|そうだん}してください。", "Anh thấy được đấy. Đừng ôm một mình, khó quá thì lại bàn tiếp nhé."),
    ],
    vocab_notes: [
      { term: "値引き", reading: "ねびき", meaning_vi: "giảm giá" },
      { term: "上限", reading: "じょうげん", meaning_vi: "mức tối đa" },
      { term: "提案", reading: "ていあん", meaning_vi: "đề xuất" },
      { term: "抱える", reading: "かかえる", meaning_vi: "ôm (việc), gánh" },
    ],
    grammar_notes: [
      { pattern: "〜ばいいか迷っています", note_vi: "Nói mình đang phân vân nên làm thế nào." },
      { pattern: "〜てみます", note_vi: "Nói sẽ thử làm việc gì đó." },
    ],
    alternatives: [
      { ja: "{少|すこ}しご{相談|そうだん}したいことがあるのですが、{今|いま}よろしいでしょうか。", vi: "Em có chuyện muốn xin ý kiến anh, bây giờ có tiện không ạ?", nuance_vi: "Mở đầu lịch sự khi xin ý kiến cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Báo cáo kết quả sau khi xin ý kiến", ja: "{鈴木|すずき}さんのアドバイスで、{五|ご}%の{範囲|はんい}で{再|さい}{提案|ていあん}しました。", vi: "Theo lời khuyên của anh Suzuki, em đã đề xuất lại trong phạm vi 5%." },
    ],
    drills: [
      { prompt_vi: "Mở đầu khi muốn xin ý kiến cấp trên", model_ja: "{少|すこ}しご{相談|そうだん}したいことがあるのですが、{今|いま}よろしいでしょうか。", hint_vi: "Dùng ご相談 để lịch sự." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{上限|じょうげん}は{決|き}まっていますか。", npc_vi: "Mức tối đa đã được quy định chưa?",
        options: [
          O("はい、{五|ご}%までです。その{範囲|はんい}で{提案|ていあん}を{考|かんが}えています。", "Vâng, tối đa 5%. Em đang nghĩ đề xuất trong phạm vi đó ạ.", "best", "Trả lời rõ ràng và cho thấy đã có phương án.", null),
          O("{分|わ}かりません。{適当|てきとう}にやってください。", "Em không biết. Anh làm tạm đi ạ.", "poor", "Không trả lời được và đẩy việc đi; nên chuẩn bị thông tin trước khi hỏi.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "order-food",
    category: "restaurant",
    level_hint: "N5",
    title: "Gọi món ở quán ăn",
    context: "Trưa ở ナカシマ, Nguyễn gọi món ở một quán cơm gần công ty.",
    goal: "Gọi món, chọn đồ uống và trả lời nhân viên về cách phục vụ.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "店員", role: "Nhân viên phục vụ" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、{注文|ちゅうもん}をお{願|ねが}いします。", "Xin lỗi, cho tôi gọi món ạ."),
      L("店員", "はい、{何|なに}になさいますか。", "Vâng, anh dùng gì ạ?"),
      L("グエン", "{日替|ひが}わり{定食|ていしょく}を{一|ひと}つと、お{茶|ちゃ}を{二|ふた}つください。", "Cho tôi một suất cơm hôm nay và hai ly trà."),
      L("店員", "{日替|ひが}わり{定食|ていしょく}ですね。お{飲|の}み{物|もの}は{食後|しょくご}でよろしいですか。", "Một suất cơm hôm nay nhé. Đồ uống dùng sau bữa được không ạ?"),
      L("グエン", "はい、{食後|しょくご}でお{願|ねが}いします。", "Vâng, cho tôi dùng sau bữa ạ."),
      L("店員", "かしこまりました。", "Vâng ạ."),
    ],
    vocab_notes: [
      { term: "日替わり定食", reading: "ひがわりていしょく", meaning_vi: "cơm suất theo ngày" },
      { term: "食後", reading: "しょくご", meaning_vi: "sau bữa ăn" },
      { term: "注文", reading: "ちゅうもん", meaning_vi: "gọi món" },
      { term: "飲み物", reading: "のみもの", meaning_vi: "đồ uống" },
    ],
    grammar_notes: [
      { pattern: "〜になさいますか", note_vi: "Cách nhân viên hỏi khách chọn món, lịch sự." },
      { pattern: "〜でよろしいですか", note_vi: "Xác nhận lại lựa chọn của khách một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{日替|ひが}わり{定食|ていしょく}を{一|ひと}つ{頂|いただ}けますか。", vi: "Cho tôi một suất cơm hôm nay được không ạ?", nuance_vi: "Lịch sự hơn 〜をください khi gọi món." },
    ],
    other_situations: [
      { situation_vi: "Hỏi có món nào không cay không", ja: "{辛|から}くないものはありますか。", vi: "Có món nào không cay không ạ?" },
    ],
    drills: [
      { prompt_vi: "Gọi một suất cơm hôm nay", model_ja: "{日替|ひが}わり{定食|ていしょく}を{一|ひと}つください。", hint_vi: "Nói món trước, rồi số lượng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{何|なに}になさいますか。", npc_vi: "Anh dùng gì ạ?",
        options: [
          O("{日替|ひが}わり{定食|ていしょく}を{一|ひと}つください。", "Cho tôi một suất cơm hôm nay.", "best", "Gọi món rõ ràng và lịch sự.", null),
          O("{早|はや}く{持|も}ってきて。", "Mang nhanh lên đi.", "poor", "Ra lệnh, thiếu lịch sự với nhân viên phục vụ.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "ask-directions",
    category: "transport-life",
    level_hint: "N5",
    title: "Hỏi đường đến nhà ga",
    context: "Nguyễn đi công tác lần đầu đến một khu lạ và hỏi đường một người đi đường.",
    goal: "Hỏi đường lịch sự, nghe chỉ đường và xác nhận lại.",
    characters: [
      { name: "グエン", role: "Khách lạ" },
      { name: "通行人", role: "Người đi đường" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、{駅|えき}はどこですか。", "Xin lỗi, ga ở đâu ạ?"),
      L("通行人", "まっすぐ{行|い}って、{二|に}つ{目|め}の{角|かど}を{右|みぎ}に{曲|ま}がってください。", "Đi thẳng, rồi rẽ phải ở ngã tư thứ hai."),
      L("グエン", "{二|に}つ{目|め}の{角|かど}を{右|みぎ}ですね。どのくらいかかりますか。", "Ngã tư thứ hai rẽ phải nhỉ. Mất khoảng bao lâu ạ?"),
      L("通行人", "{歩|ある}いて{五分|ごふん}ぐらいです。{銀行|ぎんこう}の{隣|となり}ですよ。", "Đi bộ khoảng 5 phút. Ở cạnh ngân hàng đấy."),
      L("グエン", "ありがとうございます。{助|たす}かりました。", "Cảm ơn anh. Đỡ quá ạ."),
    ],
    vocab_notes: [
      { term: "角", reading: "かど", meaning_vi: "góc đường, ngã tư" },
      { term: "右に曲がる", reading: "みぎにまがる", meaning_vi: "rẽ phải" },
      { term: "隣", reading: "となり", meaning_vi: "bên cạnh" },
      { term: "歩いて", reading: "あるいて", meaning_vi: "đi bộ" },
    ],
    grammar_notes: [
      { pattern: "〜てください（道案内）", note_vi: "Chỉ dẫn lịch sự khi nói với người lạ." },
      { pattern: "〜ですね（確認）", note_vi: "Nhắc lại thông tin để xác nhận đã nghe đúng." },
    ],
    alternatives: [
      { ja: "{恐|おそ}れ{入|い}りますが、{駅|えき}への{道|みち}を{教|おし}えていただけますか。", vi: "Xin lỗi làm phiền, anh chỉ giúp tôi đường đến ga được không ạ?", nuance_vi: "Trang trọng, dùng khi hỏi người lớn tuổi hoặc người lạ." },
    ],
    other_situations: [
      { situation_vi: "Nói không biết đường khi bị hỏi", ja: "{申|もう}し{訳|わけ}ありません。{私|わたし}もこの{辺|へん}は{詳|くわ}しくないんです。", vi: "Xin lỗi, tôi cũng không rành khu này lắm." },
    ],
    drills: [
      { prompt_vi: "Hỏi đường đến ga", model_ja: "すみません、{駅|えき}はどこですか。", hint_vi: "Mở đầu bằng すみません." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "まっすぐ{行|い}って、{右|みぎ}に{曲|ま}がってください。", npc_vi: "Đi thẳng rồi rẽ phải.",
        options: [
          O("{右|みぎ}ですね。ありがとうございます。", "Rẽ phải nhỉ. Cảm ơn anh.", "best", "Nhắc lại để xác nhận rồi cảm ơn.", null),
          O("{知|し}りません。", "Tôi không biết.", "poor", "Từ chối không giúp; nên xin lỗi hoặc gợi ý hỏi người khác.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "return-item",
    category: "shopping",
    level_hint: "N4",
    title: "Đổi trả hàng ở cửa hàng",
    context: "Nguyễn mua áo sơ mi hôm qua nhưng size không vừa, mang đến cửa hàng để đổi.",
    goal: "Trình bày lý do đổi trả, hỏi về điều kiện và xin đổi size khác.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "店員", role: "Nhân viên bán hàng" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、{昨日|きのう}{買|か}ったシャツを{返品|へんぴん}したいのですが。", "Xin lỗi, tôi muốn trả chiếc áo sơ mi mua hôm qua."),
      L("店員", "レシートはお{持|も}ちでしょうか。", "Anh có mang theo hóa đơn không ạ?"),
      L("グエン", "はい、{持|も}っています。サイズが{合|あ}わなくて。", "Vâng, tôi có. Size không vừa ạ."),
      L("店員", "{確認|かくにん}いたします。タグが{付|つ}いたままでしたら、{返品|へんぴん}できます。", "Để tôi kiểm tra. Nếu còn nguyên thẻ mác thì có thể trả được ạ."),
      L("グエン", "{分|わ}かりました。{別|べつ}のサイズと{交換|こうかん}できますか。", "Tôi hiểu rồi. Có thể đổi sang size khác không ạ?"),
      L("店員", "はい、{在庫|ざいこ}を{確認|かくにん}しますので、{少|すこ}しお{待|ま}ちください。", "Vâng, để tôi kiểm tra tồn kho, anh vui lòng đợi một chút."),
    ],
    vocab_notes: [
      { term: "返品", reading: "へんぴん", meaning_vi: "trả hàng" },
      { term: "交換", reading: "こうかん", meaning_vi: "đổi hàng" },
      { term: "在庫", reading: "ざいこ", meaning_vi: "tồn kho" },
      { term: "レシート", reading: "レシート", meaning_vi: "hóa đơn bán hàng" },
    ],
    grammar_notes: [
      { pattern: "〜したいのですが", note_vi: "Nói mong muốn một cách nhẹ nhàng khi cần nhờ vả." },
      { pattern: "〜でしたら", note_vi: "Nêu điều kiện để được làm việc gì." },
    ],
    alternatives: [
      { ja: "{昨日|きのう}{購入|こうにゅう}したシャツを、サイズの{交換|こうかん}をお{願|ねが}いできますでしょうか。", vi: "Chiếc áo sơ mi mua hôm qua, tôi muốn đổi size được không ạ?", nuance_vi: "Trang trọng, dùng khi nói với nhân viên cửa hàng lớn." },
    ],
    other_situations: [
      { situation_vi: "Hỏi thời hạn đổi trả", ja: "{返品|へんぴん}の{期限|きげん}は{何日|なんにち}までですか。", vi: "Thời hạn đổi trả là đến ngày nào ạ?" },
    ],
    drills: [
      { prompt_vi: "Xin trả hàng mua hôm qua", model_ja: "{昨日|きのう}{買|か}ったシャツを{返品|へんぴん}したいのですが。", hint_vi: "Nêu món hàng và ý muốn trước." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "レシートはお{持|も}ちでしょうか。", npc_vi: "Anh có mang theo hóa đơn không ạ?",
        options: [
          O("はい、{持|も}っています。", "Vâng, tôi có.", "best", "Trả lời rõ ràng để nhân viên xử lý nhanh.", null),
          O("{知|し}りません。レシートは{捨|す}てました。", "Tôi không biết. Tôi đã vứt hóa đơn rồi.", "poor", "Không còn hóa đơn; nên hỏi cửa hàng còn cách nào khác không.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "birthday-wish",
    category: "friends",
    level_hint: "N5",
    title: "Chúc mừng sinh nhật bạn",
    context: "Buổi sáng, Yamada chúc mừng sinh nhật Nguyễn, hai người là bạn thân ở công ty ナカシマ.",
    goal: "Chúc mừng sinh nhật bạn thân bằng cách nói thân mật và đáp lại vui vẻ.",
    characters: [
      { name: "山田", role: "Bạn" },
      { name: "グエン", role: "Bạn" },
    ],
    politeness: "casual",
    lines: [
      L("山田", "グエン、{誕生日|たんじょうび}おめでとう！", "Nguyễn, chúc mừng sinh nhật!"),
      L("グエン", "ありがとう！{覚|おぼ}えててくれたんだ。", "Cảm ơn! Cậu nhớ luôn à."),
      L("山田", "{当|あ}たり{前|まえ}じゃん。{今度|こんど}、ご{飯|はん}おごるね。", "Đương nhiên rồi. Lần tới tớ mời cơm nhé."),
      L("グエン", "まじで！{楽|たの}しみにしてる。", "Thật hả! Tớ mong lắm đó."),
    ],
    vocab_notes: [
      { term: "誕生日", reading: "たんじょうび", meaning_vi: "sinh nhật" },
      { term: "覚えてる", reading: "おぼえてる", meaning_vi: "nhớ (thân mật)" },
      { term: "当たり前", reading: "あたりまえ", meaning_vi: "đương nhiên" },
      { term: "おごる", reading: "おごる", meaning_vi: "mời, chiêu đãi" },
    ],
    grammar_notes: [
      { pattern: "〜てくれたんだ", note_vi: "Nói cảm ơn việc bạn đã làm cho mình, thể thân mật." },
      { pattern: "〜ね（確認・念押し）", note_vi: "Nhắc nhở hoặc xác nhận lời hứa một cách thân mật." },
    ],
    alternatives: [
      { ja: "{誕生日|たんじょうび}おめでとう。いい{一年|いちねん}になるといいね。", vi: "Chúc mừng sinh nhật. Mong năm mới của cậu thật tốt nhé.", nuance_vi: "Thân mật, phù hợp với bạn bè." },
    ],
    other_situations: [
      { situation_vi: "Chúc mừng sinh nhật đồng nghiệp lịch sự hơn", ja: "お{誕生日|たんじょうび}おめでとうございます。{素敵|すてき}な{一年|いちねん}になりますように。", vi: "Chúc mừng sinh nhật anh/chị. Chúc anh/chị một năm thật tuyệt." },
    ],
    drills: [
      { prompt_vi: "Chúc mừng sinh nhật bạn", model_ja: "{誕生日|たんじょうび}おめでとう！", hint_vi: "Thể thân mật, nói ngắn gọn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今度|こんど}、ご{飯|はん}おごるね。", npc_vi: "Lần tới tớ mời cơm nhé.",
        options: [
          O("まじで！ありがとう。", "Thật hả! Cảm ơn nhé.", "best", "Đáp lại vui vẻ và tự nhiên.", null),
          O("いらない。", "Không cần.", "poor", "Từ chối lòng tốt một cách cụt lủn, bạn có thể buồn.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
