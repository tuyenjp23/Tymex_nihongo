// Lô hội thoại 1 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp công sở, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng conversations.mjs.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch1 = [
  {
    key: "progress-report",
    category: "report-contact",
    level_hint: "N4",
    title: "Báo cáo tiến độ công việc",
    context: "Chiều thứ tư ở ナカシマ. Nguyễn báo cáo với trưởng nhóm Tanaka về bản báo giá đang làm.",
    goal: "Báo tình trạng công việc kèm thời hạn cụ thể, và nhờ kiểm tra giữa chừng.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{資料|しりょう}の{件|けん}で{報告|ほうこく}があります。", "Anh Tanaka, tôi có báo cáo về tài liệu."),
      L("田中", "はい、どうぞ。", "Vâng, nói đi."),
      L("グエン", "{今日|きょう}の{時点|じてん}で、{見積書|みつもりしょ}の{作成|さくせい}は{八割|はちわり}{終|お}わりました。", "Tính đến hôm nay, việc soạn báo giá đã xong khoảng 80%."),
      L("田中", "そうですか。{明日|あした}の{午前中|ごぜんちゅう}には{終|お}わりそうですか。", "Vậy à. Có thể xong vào sáng mai không?"),
      L("グエン", "はい、{明日|あした}の{午前中|ごぜんちゅう}までに{仕上|しあ}げます。{念|ねん}のため、{途中|とちゅう}で{確認|かくにん}をお{願|ねが}いできますか。", "Vâng, tôi sẽ xong trước sáng mai. Để chắc chắn, anh có thể kiểm tra giữa chừng giúp tôi không?"),
      L("田中", "わかりました。{途中|とちゅう}で{一度|いちど}{見|み}ますね。", "Được rồi. Giữa chừng tôi sẽ xem một lần."),
    ],
    vocab_notes: [
      { term: "報告", reading: "ほうこく", meaning_vi: "báo cáo" },
      { term: "見積書", reading: "みつもりしょ", meaning_vi: "bản báo giá" },
      { term: "仕上げる", reading: "しあげる", meaning_vi: "làm xong, hoàn thiện" },
      { term: "念のため", reading: "ねんのため", meaning_vi: "để chắc chắn" },
    ],
    grammar_notes: [
      { pattern: "〜そうです（終わりそう）", note_vi: "Phán đoán dựa trên tình hình hiện tại: có vẻ sẽ xong." },
      { pattern: "〜ていただけますか／〜できますか", note_vi: "Nhờ người trên một cách lịch sự khi đưa ra yêu cầu." },
    ],
    alternatives: [
      { ja: "{途中|とちゅう}で{一度|いちど}{見|み}ていただけますか。", vi: "Anh có thể xem giúp tôi một lần giữa chừng không ạ?", nuance_vi: "Lịch sự hơn một chút so với dạng 〜できますか." },
    ],
    other_situations: [
      { situation_vi: "Báo tiến độ cho khách hàng qua email", ja: "{現在|げんざい}、{作業|さぎょう}は{八割|はちわり}ほど{完了|かんりょう}しております。", vi: "Hiện công việc đã hoàn thành khoảng 80%." },
    ],
    drills: [
      { prompt_vi: "Báo công việc đã xong khoảng 80%", model_ja: "{今日|きょう}の{時点|じてん}で、{八割|はちわり}{終|お}わりました。", hint_vi: "Nêu tình trạng trước, rồi mới nói thời hạn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どうでしたか。", npc_vi: "Tình hình thế nào rồi?",
        options: [
          O("{今日|きょう}の{時点|じてん}で{八割|はちわり}{終|お}わりました。{明日|あした}の{午前中|ごぜんちゅう}に{仕上|しあ}げます。", "Tính đến hôm nay xong khoảng 80%. Tôi sẽ hoàn thành vào sáng mai.", "best", "Nói tình trạng và thời hạn cụ thể, người nghe biết ngay cần làm gì.", null),
          O("まだです。", "Chưa xong.", "poor", "Quá cụt, không kèm tiến độ hay kế hoạch; nên báo cả tình trạng lẫn thời hạn.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "delay-notice",
    category: "report-contact",
    level_hint: "N3",
    title: "Báo chậm tiến độ sớm",
    context: "Thứ năm, giờ làm việc ở ナカシマ. Yamada phát hiện kiểm thử hệ thống sẽ chậm và báo cho trưởng nhóm Suzuki ngay.",
    goal: "Báo chậm tiến độ sớm, nêu nguyên nhân ngắn gọn, và nêu cách phòng tránh lần sau.",
    characters: [
      { name: "山田", role: "Nhân viên" },
      { name: "鈴木", role: "Trưởng nhóm" },
    ],
    politeness: "keigo",
    lines: [
      L("山田", "{鈴木|すずき}さん、{少|すこ}しお{時間|じかん}よろしいでしょうか。", "Anh Suzuki, anh có thể dành chút thời gian không ạ?"),
      L("鈴木", "どうしました？", "Có chuyện gì vậy?"),
      L("山田", "{申|もう}し{訳|わけ}ありません。システムのテストが{予定|よてい}より{三日|みっか}{遅|おく}れそうです。", "Tôi xin lỗi. Việc kiểm thử hệ thống có thể chậm ba ngày so với kế hoạch."),
      L("鈴木", "{三日|みっか}ですか。{原因|げんいん}は{何|なん}ですか。", "Chậm ba ngày à? Nguyên nhân là gì?"),
      L("山田", "{仕様|しよう}の{変更|へんこう}で、{確認|かくにん}する{項目|こうもく}が{増|ふ}えてしまいました。", "Do thay đổi đặc tả nên số hạng mục cần kiểm tra tăng lên."),
      L("鈴木", "わかりました。お{客|きゃく}{様|さま}には、{私|わたし}から{一言|ひとこと}{伝|つた}えておきます。", "Được rồi. Tôi sẽ nói với khách hàng một câu."),
      L("山田", "ありがとうございます。{次|つぎ}からは、{遅|おく}れる{前|まえ}に{必|かなら}ず{連絡|れんらく}します。", "Cảm ơn anh. Từ lần sau, trước khi chậm tôi sẽ báo ngay."),
    ],
    vocab_notes: [
      { term: "申し訳ありません", reading: "もうしわけありません", meaning_vi: "Xin lỗi (rất trang trọng)." },
      { term: "原因", reading: "げんいん", meaning_vi: "nguyên nhân" },
      { term: "仕様", reading: "しよう", meaning_vi: "đặc tả, thông số kỹ thuật" },
      { term: "項目", reading: "こうもく", meaning_vi: "hạng mục" },
    ],
    grammar_notes: [
      { pattern: "〜そうです（遅れそう）", note_vi: "Báo trước khả năng sẽ xảy ra, dùng khi chưa chắc chắn." },
      { pattern: "〜ておきます", note_vi: "Làm trước một việc để chuẩn bị, ở đây là thông báo trước cho khách." },
    ],
    alternatives: [
      { ja: "{申|もう}し{訳|わけ}ありません。{予定|よてい}より{遅|おく}れる{見込|みこ}みです。", vi: "Tôi xin lỗi. Dự kiến sẽ chậm so với kế hoạch.", nuance_vi: "Trang trọng và chính thức hơn, hợp với báo cáo bằng văn bản." },
    ],
    other_situations: [
      { situation_vi: "Báo khách hàng về việc giao hàng chậm", ja: "{誠|まこと}に{申|もう}し{訳|わけ}ございませんが、{納期|のうき}が{数日|すうじつ}ずれ{込|こ}む{見込|みこ}みです。", vi: "Thành thật xin lỗi, dự kiến thời hạn giao hàng sẽ lùi vài ngày." },
    ],
    drills: [
      { prompt_vi: "Xin lỗi vì tiến độ bị chậm", model_ja: "{申|もう}し{訳|わけ}ありません。{予定|よてい}より{遅|おく}れそうです。", hint_vi: "Xin lỗi trước, rồi nêu việc bị chậm." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どうしました？", npc_vi: "Có chuyện gì vậy?",
        options: [
          O("{申|もう}し{訳|わけ}ありません。{予定|よてい}より{三日|みっか}{遅|おく}れそうです。", "Tôi xin lỗi. Có thể chậm ba ngày so với kế hoạch.", "best", "Xin lỗi, nêu rõ mức chậm, rất rõ ràng.", null),
          O("{遅|おく}れました。{仕方|しかた}ないです。", "Chậm rồi. Đành vậy thôi.", "poor", "Không xin lỗi và nghe như đổ lỗi; hãy xin lỗi trước rồi nêu nguyên nhân.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "meeting-facilitate",
    category: "meeting",
    level_hint: "N4",
    title: "Điều phối buổi họp nhóm",
    context: "Đầu buổi họp nhóm ở ナカシマ. Tanaka chủ trì, Nguyễn đóng vai thư ký ghi chú.",
    goal: "Mở đầu cuộc họp, đưa ra chủ đề, và chốt thời gian cho buổi họp sau.",
    characters: [
      { name: "田中", role: "Chủ trì" },
      { name: "グエン", role: "Thư ký" },
    ],
    politeness: "polite",
    lines: [
      L("田中", "では、{時間|じかん}になりましたので、{会議|かいぎ}を{始|はじ}めます。", "Đã đến giờ, chúng ta bắt đầu cuộc họp."),
      L("田中", "{今日|きょう}の{議題|ぎだい}は、{新|あたら}しい{見積|みつも}りの{方法|ほうほう}です。", "Hôm nay chủ đề là phương pháp báo giá mới."),
      L("グエン", "すみません、{一|ひと}つ{確認|かくにん}してもいいですか。", "Xin lỗi, tôi xác nhận một điều được không ạ?"),
      L("田中", "はい、どうぞ。", "Vâng, mời."),
      L("グエン", "{結論|けつろん}は{今日|きょう}{決|き}めますか、それとも{次回|じかい}ですか。", "Hôm nay chúng ta chốt kết luận luôn, hay để buổi sau?"),
      L("田中", "{時間|じかん}が{足|た}りないので、{次回|じかい}に{回|まわ}しましょう。", "Vì không đủ thời gian nên chuyển sang buổi sau."),
      L("田中", "では、{最後|さいご}に{次回|じかい}の{日程|にってい}を{決|き}めましょう。", "Cuối cùng, chúng ta chốt lịch buổi sau."),
    ],
    vocab_notes: [
      { term: "議題", reading: "ぎだい", meaning_vi: "chủ đề cuộc họp" },
      { term: "結論", reading: "けつろん", meaning_vi: "kết luận" },
      { term: "次回", reading: "じかい", meaning_vi: "lần tới" },
      { term: "日程", reading: "にってい", meaning_vi: "lịch trình, ngày giờ" },
    ],
    grammar_notes: [
      { pattern: "〜ので", note_vi: "Nêu lý do một cách lịch sự, thường đặt trước mệnh đề kết quả." },
      { pattern: "〜ましょう", note_vi: "Đề nghị cùng làm việc gì đó, mang tính rủ rê." },
    ],
    alternatives: [
      { ja: "{結論|けつろん}は{次回|じかい}に{持|も}ち{越|こ}すという{形|かたち}でよろしいでしょうか。", vi: "Chúng ta để kết luận sang buổi sau, được chứ ạ?", nuance_vi: "Lịch sự hơn khi đề xuất trước mặt cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Mở đầu buổi họp với khách hàng", ja: "{本日|ほんじつ}はお{時間|じかん}をいただき、ありがとうございます。", vi: "Hôm nay cảm ơn anh/chị đã dành thời gian." },
    ],
    drills: [
      { prompt_vi: "Hỏi có nên quyết định ngay hôm nay không", model_ja: "{結論|けつろん}は{今日|きょう}{決|き}めますか。", hint_vi: "Dùng ますか để hỏi lịch sự." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "では、{次回|じかい}の{日程|にってい}を{決|き}めましょう。", npc_vi: "Vậy, chúng ta chốt lịch buổi sau.",
        options: [
          O("{水曜日|すいようび}の{午後|ごご}はいかがでしょうか。", "Chiều thứ tư có tiện không ạ?", "best", "Đề xuất cụ thể giúp nhóm chốt nhanh.", null),
          O("いつでもいいです。", "Lúc nào cũng được.", "poor", "Trả lời mơ hồ khiến nhóm khó chốt; nên đề xuất một khung giờ cụ thể.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "meeting-minutes",
    category: "meeting",
    level_hint: "N4",
    title: "Xác nhận biên bản họp",
    context: "Sau buổi họp, Nguyễn gửi biên bản cho trưởng nhóm Tanaka để xác nhận.",
    goal: "Nhờ người trên xác nhận biên bản, nhận góp ý sửa và xử lý sai sót một cách chuyên nghiệp.",
    characters: [
      { name: "グエン", role: "Thư ký" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{本日|ほんじつ}の{会議|かいぎ}の{議事録|ぎじろく}を{作成|さくせい}しました。{確認|かくにん}をお{願|ねが}いします。", "Tôi đã soạn biên bản cuộc họp hôm nay. Nhờ anh xác nhận giúp."),
      L("田中", "ありがとうございます。{後|あと}で{目|め}を{通|とお}しておきます。", "Cảm ơn. Lát nữa tôi sẽ xem qua."),
      L("田中", "{一|ひと}つ、{修正|しゅうせい}してほしい{点|てん}があります。", "Có một chỗ tôi muốn sửa."),
      L("グエン", "はい、どの{部分|ぶぶん}でしょうか。", "Vâng, phần nào ạ?"),
      L("田中", "{担当|たんとう}の{欄|らん}に、{山田|やまだ}さんの{名前|なまえ}が{抜|ぬ}けています。", "Ở ô người phụ trách, thiếu tên anh Yamada."),
      L("グエン", "{失礼|しつれい}しました。すぐに{直|なお}して、{改|あらた}めてお{送|おく}りします。", "Xin lỗi anh. Tôi sửa ngay rồi gửi lại."),
    ],
    vocab_notes: [
      { term: "議事録", reading: "ぎじろく", meaning_vi: "biên bản họp" },
      { term: "担当", reading: "たんとう", meaning_vi: "người phụ trách" },
      { term: "修正", reading: "しゅうせい", meaning_vi: "chỉnh sửa" },
      { term: "失礼しました", reading: "しつれいしました", meaning_vi: "Xin lỗi (khi có sai sót nhỏ)." },
    ],
    grammar_notes: [
      { pattern: "〜ておきます", note_vi: "Chuẩn bị trước, ở đây là sẽ xem qua sau." },
      { pattern: "〜てほしい", note_vi: "Nói mong muốn của mình về việc người khác làm; khi nói với người trên nên dùng 〜ていただけますか." },
    ],
    alternatives: [
      { ja: "{一|ひと}つ、{修正|しゅうせい}をお{願|ねが}いできますでしょうか。", vi: "Có một chỗ, anh có thể sửa giúp được không ạ?", nuance_vi: "Lịch sự hơn 〜てほしい khi nói với cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Nhận góp ý sửa tài liệu từ khách hàng", ja: "{貴重|きちょう}なご{意見|いけん}をありがとうございます。すぐに{修正|しゅうせい}いたします。", vi: "Cảm ơn ý kiến quý báu. Chúng tôi sẽ sửa ngay." },
    ],
    drills: [
      { prompt_vi: "Xin lỗi và nói sẽ sửa ngay", model_ja: "{失礼|しつれい}しました。すぐに{直|なお}します。", hint_vi: "Nhận lỗi, rồi nói việc sẽ làm." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{一|ひと}つ、{修正|しゅうせい}してほしい{点|てん}があります。", npc_vi: "Có một chỗ tôi muốn sửa.",
        options: [
          O("{失礼|しつれい}しました。すぐに{直|なお}します。", "Xin lỗi anh. Tôi sẽ sửa ngay.", "best", "Nhận lỗi và cho biết sẽ làm gì, rất gọn.", null),
          O("でも、{私|わたし}は{悪|わる}くないです。", "Nhưng tôi không sai.", "poor", "Cãi lại người trên ngay khi bị góp ý là điều nên tránh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "phone-take-call",
    category: "phone",
    level_hint: "N4",
    title: "Nhận điện thoại khi người cần gặp đang vắng",
    context: "Buổi sáng ở ナカシマ. Nguyễn nhận điện thoại từ khách hàng Sato, lúc đó anh Yamada đang ra ngoài.",
    goal: "Xử lý cuộc gọi đến khi người cần nghe máy đang vắng, ghi lại thông tin và hẹn gọi lại.",
    characters: [
      { name: "グエン", role: "Nhân viên nhận điện" },
      { name: "佐藤", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "はい、ナカシマでございます。", "Vâng, công ty ナカシマ xin nghe ạ."),
      L("佐藤", "{お世話|おせわ}になっております。{株式会社|かぶしきがいしゃ}{東京|とうきょう}{商事|しょうじ}の{佐藤|さとう}と{申|もう}します。", "Xin chào, tôi là Sato của công ty Tokyo Shoji."),
      L("グエン", "{佐藤|さとう}{様|さま}、いつもありがとうございます。", "Anh Sato, cảm ơn anh luôn hỗ trợ."),
      L("佐藤", "{山田|やまだ}さんはいらっしゃいますか。", "Anh Yamada có ở đó không?"),
      L("グエン", "{申|もう}し{訳|わけ}ございません。{山田|やまだ}は{只今|ただいま}{席|せき}を{外|はず}しております。", "Xin lỗi anh, anh Yamada hiện không có ở chỗ."),
      L("佐藤", "そうですか。{戻|もど}りましたら、お{電話|でんわ}をいただけますか。", "Vậy à. Khi anh ấy về, nhờ anh ấy gọi lại cho tôi được không?"),
      L("グエン", "かしこまりました。{念|ねん}のため、お{名前|なまえ}と{電話番号|でんわばんごう}をお{伺|うかが}いしてもよろしいでしょうか。", "Vâng ạ. Để chắc chắn, cho tôi xin tên và số điện thoại của anh được không ạ?"),
    ],
    vocab_notes: [
      { term: "只今", reading: "ただいま", meaning_vi: "hiện tại, lúc này" },
      { term: "席を外す", reading: "せきをはずす", meaning_vi: "ra khỏi chỗ ngồi" },
      { term: "折り返し", reading: "おりかえし", meaning_vi: "gọi lại" },
      { term: "伺う", reading: "うかがう", meaning_vi: "hỏi (khiêm nhường)" },
    ],
    grammar_notes: [
      { pattern: "〜ております", note_vi: "Dạng khiêm nhường khi nói về người trong công ty mình trước khách." },
      { pattern: "〜ましたら", note_vi: "Nói \"khi ... rồi\" một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{戻|もど}り{次第|しだい}、お{電話|でんわ}させますので、{少|すこ}しお{待|ま}ちいただけますか。", vi: "Ngay khi anh ấy về, tôi sẽ nhờ anh ấy gọi lại. Anh vui lòng chờ một chút được không ạ?", nuance_vi: "Trang trọng hơn khi bạn cần hứa một việc cho người khác." },
    ],
    other_situations: [
      { situation_vi: "Khách gọi đến nhưng không rõ người cần gặp", ja: "{恐|おそ}れ{入|い}りますが、どちらの{山田|やまだ}でしょうか。", vi: "Xin lỗi, anh hỏi là anh Yamada của phòng nào ạ?" },
    ],
    drills: [
      { prompt_vi: "Báo người cần gặp đang vắng", model_ja: "{申|もう}し{訳|わけ}ございません。{只今|ただいま}{席|せき}を{外|はず}しております。", hint_vi: "Xin lỗi trước, rồi mới nói tình trạng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{山田|やまだ}さんはいらっしゃいますか。", npc_vi: "Anh Yamada có ở đó không?",
        options: [
          O("{申|もう}し{訳|わけ}ございません。{只今|ただいま}{席|せき}を{外|はず}しております。{戻|もど}り{次第|しだい}、お{電話|でんわ}するよう{伝|つた}えます。", "Xin lỗi anh, anh ấy đang ra ngoài. Khi anh ấy về, tôi sẽ nhắn để gọi lại cho anh.", "best", "Xin lỗi, nêu tình trạng và hứa sẽ chuyển lời, rất đủ.", null),
          O("いません。", "Không có.", "poor", "Quá cộc lốc, thiếu lịch sự với khách hàng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "phone-schedule-call",
    category: "phone",
    level_hint: "N4",
    title: "Gọi điện hẹn lịch làm việc",
    context: "Buổi chiều, Nguyễn gọi cho khách Sato để xác nhận thời gian buổi họp tuần sau.",
    goal: "Gọi điện hẹn lịch rõ ràng, xác nhận lại và hẹn gửi email chốt.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{お世話|おせわ}になっております。ナカシマのグエンと{申|もう}します。", "Xin chào, tôi là Nguyễn của công ty ナカシマ."),
      L("佐藤", "はい、{お世話|おせわ}になっております。どうされましたか。", "Vâng, cảm ơn anh. Có chuyện gì vậy ạ?"),
      L("グエン", "{来週|らいしゅう}の{打|う}ち{合|あ}わせの{日時|にちじ}について、ご{相談|そうだん}したくお{電話|でんわ}いたしました。", "Tôi gọi để trao đổi về thời gian buổi họp tuần sau."),
      L("佐藤", "ああ、そうでしたね。{火曜日|かようび}の{午後|ごご}はいかがでしょうか。", "À, đúng rồi nhỉ. Chiều thứ ba có tiện không ạ?"),
      L("グエン", "{火曜日|かようび}の{午後|ごご}ですね。{確認|かくにん}して、{改|あらた}めてメールでご{連絡|れんらく}いたします。", "Chiều thứ ba nhé. Tôi xác nhận lại rồi sẽ liên lạc qua email."),
      L("佐藤", "はい、よろしくお{願|ねが}いします。", "Vâng, mong anh giúp đỡ."),
      L("グエン", "{失礼|しつれい}いたします。", "Xin phép anh, tôi xin phép cúp máy."),
    ],
    vocab_notes: [
      { term: "打ち合わせ", reading: "うちあわせ", meaning_vi: "buổi trao đổi, họp bàn" },
      { term: "日時", reading: "にちじ", meaning_vi: "ngày giờ" },
      { term: "相談", reading: "そうだん", meaning_vi: "trao đổi, bàn bạc" },
      { term: "改めて", reading: "あらためて", meaning_vi: "sau đó, nói lại" },
    ],
    grammar_notes: [
      { pattern: "〜したくお電話いたしました", note_vi: "Nói mục đích cuộc gọi một cách khiêm nhường." },
      { pattern: "〜ですね", note_vi: "Xác nhận lại điều đã nghe, để đôi bên cùng hiểu." },
    ],
    alternatives: [
      { ja: "{恐|おそ}れ{入|い}りますが、{火曜日|かようび}の{午後|ごご}でご{都合|つごう}はいかがでしょうか。", vi: "Xin lỗi anh, chiều thứ ba có tiện cho anh không ạ?", nuance_vi: "Trang trọng hơn khi hỏi thời gian của khách." },
    ],
    other_situations: [
      { situation_vi: "Xác nhận lại lịch đã hẹn sau khi gọi", ja: "{念|ねん}のため、{火曜日|かようび}の{午後|ごご}の{件|けん}をメールでも{送|おく}らせていただきます。", vi: "Để chắc chắn, tôi sẽ gửi lại nội dung buổi chiều thứ ba qua email." },
    ],
    drills: [
      { prompt_vi: "Gọi để hẹn lịch họp", model_ja: "{来週|らいしゅう}の{打|う}ち{合|あ}わせについて、お{電話|でんわ}いたしました。", hint_vi: "Nói mục đích cuộc gọi trước." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{火曜日|かようび}の{午後|ごご}はいかがでしょうか。", npc_vi: "Chiều thứ ba có tiện không ạ?",
        options: [
          O("{火曜日|かようび}の{午後|ごご}で{結構|けっこう}です。ありがとうございます。", "Chiều thứ ba là được ạ. Cảm ơn anh.", "best", "Đồng ý rõ ràng và cảm ơn, kết thúc gọn.", null),
          O("はい、いいです。", "Vâng, được.", "poor", "Đúng nghĩa nhưng thiếu lịch sự và không xác nhận rõ thời gian.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "apology-mistake",
    category: "request-apology",
    level_hint: "N4",
    title: "Xin lỗi vì nhập sai số liệu",
    context: "Trước khi gửi tài liệu cho đối tác, Yamada phát hiện mình nhập sai một chữ số trong bảng số liệu và báo cho trưởng nhóm Suzuki.",
    goal: "Xin lỗi về sai sót, nêu cách khắc phục và cam kết phòng tránh.",
    characters: [
      { name: "山田", role: "Nhân viên" },
      { name: "鈴木", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("山田", "{鈴木|すずき}さん、{申|もう}し{訳|わけ}ありません。{先|さき}ほどの{資料|しりょう}の{数字|すうじ}に{誤|あやま}りがありました。", "Anh Suzuki, tôi xin lỗi. Số liệu trong tài liệu lúc nãy có sai sót."),
      L("鈴木", "え、どの{部分|ぶぶん}ですか。", "Hả, phần nào vậy?"),
      L("山田", "{売上|うりあげ}の{合計|ごうけい}を、{一桁|ひとけた}{間違|まちが}えて{入力|にゅうりょく}していました。", "Tôi đã nhập sai một chữ số ở tổng doanh thu."),
      L("鈴木", "それは{困|こま}りますね。{取引先|とりひきさき}に{送|おく}る{前|まえ}に{気|き}づけて{良|よ}かったです。", "Việc đó rắc rối đấy. May là phát hiện trước khi gửi cho đối tác."),
      L("山田", "{今後|こんご}は、{提出|ていしゅつ}する{前|まえ}に{二人|ふたり}で{確認|かくにん}するようにします。", "Từ sau, trước khi nộp tôi sẽ kiểm tra cùng một người khác."),
      L("鈴木", "{分|わ}かりました。{修正版|しゅうせいばん}を{今日|きょう}{中|じゅう}に{共有|きょうゆう}してください。", "Được rồi. Hôm nay gửi lại bản đã sửa cho tôi."),
    ],
    vocab_notes: [
      { term: "誤り", reading: "あやまり", meaning_vi: "sai sót" },
      { term: "一桁", reading: "ひとけた", meaning_vi: "một chữ số" },
      { term: "今後", reading: "こんご", meaning_vi: "sau này, từ nay" },
      { term: "修正版", reading: "しゅうせいばん", meaning_vi: "bản đã sửa" },
    ],
    grammar_notes: [
      { pattern: "〜ようにします", note_vi: "Cam kết sẽ cố gắng làm theo một cách nhất định." },
      { pattern: "〜前に", note_vi: "Nói làm việc gì trước một hành động khác." },
    ],
    alternatives: [
      { ja: "{大変|たいへん}{失礼|しつれい}いたしました。{今後|こんご}は{十分|じゅうぶん}{注意|ちゅうい}いたします。", vi: "Tôi thành thật xin lỗi. Từ nay tôi sẽ hết sức chú ý.", nuance_vi: "Trang trọng hơn khi nói với khách hàng hoặc cấp trên cao." },
    ],
    other_situations: [
      { situation_vi: "Báo khách hàng về sai sót trong hóa đơn", ja: "{誠|まこと}に{申|もう}し{訳|わけ}ございません。すぐに{修正|しゅうせい}して{再|さい}{送|そう}いたします。", vi: "Thành thật xin lỗi. Chúng tôi sẽ sửa ngay và gửi lại." },
    ],
    drills: [
      { prompt_vi: "Xin lỗi và hứa cẩn thận hơn", model_ja: "{申|もう}し{訳|わけ}ありません。{今後|こんご}は{気|き}をつけます。", hint_vi: "Xin lỗi trước, rồi cam kết." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どの{部分|ぶぶん}ですか。", npc_vi: "Phần nào vậy?",
        options: [
          O("{売上|うりあげ}の{合計|ごうけい}です。{申|もう}し{訳|わけ}ありません。", "Là phần tổng doanh thu. Tôi xin lỗi.", "best", "Nêu rõ chỗ sai rồi xin lỗi là cách làm đúng.", null),
          O("{私|わたし}のせいじゃないです。", "Không phải lỗi của tôi.", "poor", "Đổ lỗi là điều tối kỵ ở công sở Nhật.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "request-ask-favor",
    category: "request-apology",
    level_hint: "N4",
    title: "Nhờ đồng nghiệp giúp việc gấp",
    context: "Chiều thứ tư, Nguyễn cần thêm người làm biểu đồ cho tài liệu nộp sáng hôm sau và nhờ đồng nghiệp Yamada.",
    goal: "Nhờ đồng nghiệp giúp việc gấp một cách lịch sự, hỏi thời gian rảnh và cảm ơn.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{山田|やまだ}さん、{今|いま}、お{時間|じかん}ありますか。", "Anh Yamada, bây giờ anh có rảnh không ạ?"),
      L("山田", "はい、どうしましたか。", "Vâng, có chuyện gì vậy?"),
      L("グエン", "{実|じつ}は、{明日|あした}の{提出|ていしゅつ}{資料|しりょう}のグラフを{作|つく}るのを{手伝|てつだ}っていただけないでしょうか。", "Thật ra, anh có thể giúp tôi làm biểu đồ cho tài liệu nộp ngày mai không ạ?"),
      L("山田", "グラフですか。{今|いま}の{作業|さぎょう}が{終|お}わるのは{何時|なんじ}ごろですか。", "Biểu đồ à? Khoảng mấy giờ việc anh đang làm sẽ xong?"),
      L("グエン", "{五時|ごじ}ごろには{終|お}わる{予定|よてい}です。{遅|おそ}くなって{申|もう}し{訳|わけ}ないのですが、お{願|ねが}いできますか。", "Khoảng năm giờ thì xong. Xin lỗi vì làm phiền muộn, anh giúp được không ạ?"),
      L("山田", "わかりました。{六時|ろくじ}からなら{手伝|てつだ}えます。", "Được rồi. Sau sáu giờ tôi giúp được."),
      L("グエン", "ありがとうございます。{助|たす}かります。", "Cảm ơn anh, đỡ quá."),
    ],
    vocab_notes: [
      { term: "実は", reading: "じつは", meaning_vi: "thật ra là" },
      { term: "提出", reading: "ていしゅつ", meaning_vi: "nộp" },
      { term: "作業", reading: "さぎょう", meaning_vi: "công việc đang làm" },
      { term: "助かります", reading: "たすかります", meaning_vi: "đỡ quá, nhờ anh/chị mà được" },
    ],
    grammar_notes: [
      { pattern: "〜ていただけないでしょうか", note_vi: "Nhờ vả lịch sự, mềm hơn 〜てください." },
      { pattern: "〜のですが", note_vi: "Mở đầu lời nhờ một cách nhẹ nhàng." },
    ],
    alternatives: [
      { ja: "{お忙|いそが}しいところ{恐|おそ}れ{入|い}りますが、{少|すこ}し{手伝|てつだ}っていただけますか。", vi: "Xin lỗi vì làm phiền lúc anh đang bận, anh giúp tôi một chút được không ạ?", nuance_vi: "Rất lịch sự, hợp khi nhờ người không cùng nhóm." },
    ],
    other_situations: [
      { situation_vi: "Nhờ đổi ca trực với đồng nghiệp", ja: "{悪|わる}いんですが、{来週|らいしゅう}の{当番|とうばん}を{代|か}わっていただけますか。", vi: "Xin lỗi, anh đổi giúp tôi trực tuần sau được không?" },
    ],
    drills: [
      { prompt_vi: "Nhờ người khác giúp việc gấp", model_ja: "{手伝|てつだ}っていただけないでしょうか。", hint_vi: "Dùng 〜ていただけないでしょうか để nhờ nhẹ nhàng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{何時|なんじ}からなら{大丈夫|だいじょうぶ}ですか。", npc_vi: "Từ mấy giờ thì được ạ?",
        options: [
          O("{六時|ろくじ}からでお{願|ねが}いできますか。", "Anh giúp tôi từ sáu giờ được không ạ?", "best", "Chốt thời gian cụ thể và vẫn lịch sự.", null),
          O("はやく{手伝|てつだ}って！", "Giúp nhanh lên đi!", "poor", "Ra lệnh, không phù hợp với đồng nghiệp hoặc người không cùng nhóm.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "thank-boss",
    category: "boss-colleague",
    level_hint: "N4",
    title: "Cảm ơn trưởng phòng sau buổi hướng dẫn",
    context: "Buổi sáng, Nguyễn đến cảm ơn trưởng phòng ở ナカシマ vì đã dành thời gian hướng dẫn công việc hôm trước.",
    goal: "Cảm ơn cấp trên một cách trang trọng và cho thấy mình sẽ tiếp thu.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "部長", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、{先日|せんじつ}は{貴重|きちょう}なお{時間|じかん}をありがとうございました。", "Thưa trưởng phòng, hôm trước cảm ơn anh đã dành thời gian quý báu."),
      L("部長", "いいえ、{役|やく}に{立|た}ちましたか。", "Không có gì. Có ích cho cậu không?"),
      L("グエン", "はい、{大|たい}へん{勉強|べんきょう}になりました。", "Vâng, tôi đã học được rất nhiều."),
      L("部長", "それは{良|よ}かった。{次|つぎ}は{自分|じぶん}で{進|すす}めてみてください。", "Tốt quá. Lần tới thử tự làm đi nhé."),
      L("グエン", "はい、{頑張|がんば}ります。{何|なに}かあれば、また{相談|そうだん}させていただきます。", "Vâng, tôi sẽ cố gắng. Có gì tôi sẽ xin ý kiến anh."),
    ],
    vocab_notes: [
      { term: "貴重", reading: "きちょう", meaning_vi: "quý báu" },
      { term: "役に立つ", reading: "やくにたつ", meaning_vi: "có ích" },
      { term: "勉強になりました", reading: "べんきょうになりました", meaning_vi: "học được nhiều điều" },
      { term: "相談", reading: "そうだん", meaning_vi: "xin ý kiến, bàn bạc" },
    ],
    grammar_notes: [
      { pattern: "〜させていただきます", note_vi: "Xin phép làm việc gì đó một cách khiêm nhường, thường dùng khi tự nguyện làm." },
      { pattern: "〜てみてください", note_vi: "Khuyến khích người khác thử làm việc gì đó." },
    ],
    alternatives: [
      { ja: "{先日|せんじつ}は、ご{指導|しどう}いただき、{誠|まこと}にありがとうございました。", vi: "Hôm trước cảm ơn anh đã chỉ dạy, thật sự cảm ơn anh.", nuance_vi: "Trang trọng hơn, dùng với cấp trên cao." },
    ],
    other_situations: [
      { situation_vi: "Cảm ơn khách hàng sau cuộc họp", ja: "{本日|ほんじつ}はお{時間|じかん}をいただき、{誠|まこと}にありがとうございました。", vi: "Hôm nay cảm ơn anh/chị đã dành thời gian cho chúng tôi." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn sếp đã dành thời gian", model_ja: "{先日|せんじつ}は{貴重|きちょう}なお{時間|じかん}をありがとうございました。", hint_vi: "Dùng đầu câu 先日 để nói hôm trước." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{役|やく}に{立|た}ちましたか。", npc_vi: "Có ích cho cậu không?",
        options: [
          O("はい、{大|たい}へん{勉強|べんきょう}になりました。", "Vâng, tôi đã học được rất nhiều.", "best", "Trả lời tích cực, cho thấy mình có tiếp thu.", null),
          O("まあまあです。", "Tàm tạm thôi.", "poor", "Nghe thiếu sự trân trọng với sự hướng dẫn của cấp trên.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "colleague-thanks",
    category: "boss-colleague",
    level_hint: "N5",
    title: "Cảm ơn đồng nghiệp đã giúp",
    context: "Sáng thứ hai ở ナカシマ. Nguyễn cảm ơn đồng nghiệp Yamada vì hôm qua đã giúp kịp hạn nộp tài liệu.",
    goal: "Cảm ơn đồng nghiệp ấm áp và đề nghị đáp lễ.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{山田|やまだ}さん、{昨日|きのう}は{本当|ほんとう}にありがとうございました。", "Anh Yamada, hôm qua thật sự cảm ơn anh."),
      L("山田", "いいえ、{無事|ぶじ}に{間|ま}に{合|あ}ってよかったですね。", "Không có gì. May là kịp giờ nhỉ."),
      L("グエン", "{助|たす}かりました。{今度|こんど}、{昼食|ちゅうしょく}をご{馳走|ちそう}させてください。", "Đỡ quá. Lần tới để tôi mời anh bữa trưa nhé."),
      L("山田", "それは{楽|たの}しみです。{期待|きたい}していますよ。", "Vậy thì mong quá. Tôi chờ đấy."),
    ],
    vocab_notes: [
      { term: "無事に間に合う", reading: "ぶじにまにあう", meaning_vi: "kịp giờ một cách suôn sẻ" },
      { term: "助かりました", reading: "たすかりました", meaning_vi: "đỡ quá" },
      { term: "昼食", reading: "ちゅうしょく", meaning_vi: "bữa trưa" },
      { term: "ご馳走", reading: "ごちそう", meaning_vi: "mời ăn/chiêu đãi" },
    ],
    grammar_notes: [
      { pattern: "〜させてください", note_vi: "Xin được làm việc gì đó, thường dùng để đề nghị mình làm." },
      { pattern: "〜てよかったですね", note_vi: "Chia sẻ niềm vui khi việc có kết quả tốt." },
    ],
    alternatives: [
      { ja: "{本当|ほんとう}に{助|たす}かりました。ぜひ{今度|こんど}お{礼|れい}をさせてください。", vi: "Thật sự đỡ quá. Nhất định để tôi cảm ơn anh lần tới nhé.", nuance_vi: "Thân mật hơn một chút, dùng với đồng nghiệp cùng nhóm." },
    ],
    other_situations: [
      { situation_vi: "Đồng nghiệp rủ đi ăn sau giờ làm", ja: "ぜひ、お{願|ねが}いします。", vi: "Vâng, nhất định rồi ạ." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn đồng nghiệp đã giúp hôm qua", model_ja: "{昨日|きのう}は{本当|ほんとう}にありがとうございました。", hint_vi: "Dùng 昨日 để nói hôm qua." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今度|こんど}、ご{飯|はん}でも{行|い}きましょうか。", npc_vi: "Lần tới mình đi ăn cơm nhé?",
        options: [
          O("ぜひ、お{願|ねが}いします。", "Vâng, nhất định ạ.", "best", "Đáp lại ấm áp và nhận lời vui vẻ.", null),
          O("いいえ、{結構|けっこう}です。", "Không, thôi ạ.", "poor", "Từ chối cộc lốc, nên trả lời ấm áp hơn.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
