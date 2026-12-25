// Lô hội thoại 2 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp công sở, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng conversations.mjs và lô 1.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch2 = [
  {
    key: "first-day-greeting",
    category: "workplace",
    level_hint: "N5",
    title: "Chào hỏi ngày đầu đi làm",
    context: "Sáng thứ hai ngày đầu tiên ở ナカシマ. Nguyễn được anh Yamada dẫn đi giới thiệu với phòng kinh doanh.",
    goal: "Tự giới thiệu ngắn gọn, nói lời mong được giúp đỡ, và nhờ hỗ trợ khi chưa quen việc.",
    characters: [
      { name: "グエン", role: "Nhân viên mới" },
      { name: "山田", role: "Đồng nghiệp hướng dẫn" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "はじめまして。{今日|きょう}から{営業部|えいぎょうぶ}でお{世話|せわ}になります、グエンです。", "Xin chào, từ hôm nay tôi sẽ làm việc ở phòng kinh doanh, tôi là Nguyễn."),
      L("山田", "グエンさん、ようこそ。{私|わたし}は{山田|やまだ}です。どうぞよろしく。", "Chào mừng anh Nguyễn. Tôi là Yamada. Rất mong được hợp tác."),
      L("グエン", "{今日|きょう}から{頑張|がんば}ります。{何|なに}か{分|わ}からないことがあったら、{聞|き}いてもいいですか。", "Từ hôm nay tôi sẽ cố gắng. Nếu có gì chưa hiểu, tôi hỏi được không ạ?"),
      L("山田", "もちろんです。{困|こま}ったら{遠慮|えんりょ}なく{声|こえ}をかけてくださいね。", "Tất nhiên rồi. Có khó khăn gì thì cứ gọi tôi nhé."),
    ],
    vocab_notes: [
      { term: "はじめまして", reading: "はじめまして", meaning_vi: "Rất hân hạnh được gặp (dùng lần đầu gặp)." },
      { term: "お世話になります", reading: "おせわになります", meaning_vi: "Mong được giúp đỡ (dùng khi bắt đầu làm việc cùng)." },
      { term: "遠慮なく", reading: "えんりょなく", meaning_vi: "đừng ngại, cứ tự nhiên" },
      { term: "声をかける", reading: "こえをかける", meaning_vi: "gọi, bắt chuyện" },
    ],
    grammar_notes: [
      { pattern: "〜ことがあったら", note_vi: "Nói \"nếu có việc ... thì\" để đưa ra giả định." },
      { pattern: "〜てもいいですか", note_vi: "Xin phép làm việc gì đó một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{至|いた}らない{点|てん}もあると{思|おも}いますが、どうぞよろしくお{願|ねが}いします。", vi: "Có thể tôi còn nhiều thiếu sót, mong được giúp đỡ.", nuance_vi: "Khiêm nhường hơn, hợp khi chào cả phòng." },
    ],
    other_situations: [
      { situation_vi: "Chào cả phòng khi mới vào", ja: "{本日|ほんじつ}から{参|まい}りました、グエンと{申|もう}します。どうぞよろしくお{願|ねが}いいたします。", vi: "Từ hôm nay tôi về làm việc, tôi tên là Nguyễn. Rất mong được giúp đỡ." },
    ],
    drills: [
      { prompt_vi: "Tự giới thiệu ngày đầu đi làm", model_ja: "はじめまして。{今日|きょう}から{営業部|えいぎょうぶ}でお{世話|せわ}になります。", hint_vi: "Mở đầu bằng はじめまして." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "グエンさん、ようこそ。", npc_vi: "Chào mừng anh Nguyễn.",
        options: [
          O("よろしくお{願|ねが}いします。{頑張|がんば}ります。", "Mong được giúp đỡ. Tôi sẽ cố gắng.", "best", "Đáp lại đủ lịch sự và thể hiện quyết tâm.", null),
          O("よろしく。", "Ừ, chào.", "poor", "Quá thân mật khi mới gặp, nên dùng よろしくお願いします.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "lunch-invite",
    category: "workplace",
    level_hint: "N5",
    title: "Rủ đồng nghiệp đi ăn trưa",
    context: "Giờ nghỉ trưa ở ナカシマ. Yamada rủ Nguyễn đi ăn cùng.",
    goal: "Rủ và nhận lời đi ăn trưa, thống nhất địa điểm và giờ gặp.",
    characters: [
      { name: "山田", role: "Đồng nghiệp" },
      { name: "グエン", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("山田", "グエンさん、{今日|きょう}の{昼食|ちゅうしょく}、いっしょにどうですか。", "Anh Nguyễn, bữa trưa hôm nay đi ăn cùng nhau không?"),
      L("グエン", "いいですね。ぜひ、お{願|ねが}いします。どこに{行|い}きますか。", "Hay đấy. Nhất định rồi. Mình đi đâu ạ?"),
      L("山田", "{近|ちか}くの{定食屋|ていしょくや}はどうですか。{安|やす}くておいしいですよ。", "Quán cơm gần đây thì sao? Vừa rẻ vừa ngon đấy."),
      L("グエン", "いいですね。{十二時|じゅうにじ}にエレベーターの{前|まえ}で{待|ま}ち{合|あ}わせしましょう。", "Hay đấy. Mình hẹn gặp ở trước thang máy lúc 12 giờ nhé."),
      L("山田", "わかりました。{楽|たの}しみにしています。", "Được rồi. Tôi mong chờ đấy."),
    ],
    vocab_notes: [
      { term: "昼食", reading: "ちゅうしょく", meaning_vi: "bữa trưa" },
      { term: "定食屋", reading: "ていしょくや", meaning_vi: "quán cơm suất" },
      { term: "待ち合わせ", reading: "まちあわせ", meaning_vi: "hẹn gặp" },
      { term: "楽しみ", reading: "たのしみ", meaning_vi: "mong chờ, háo hức" },
    ],
    grammar_notes: [
      { pattern: "〜はどうですか", note_vi: "Đưa ra gợi ý và hỏi ý kiến người nghe." },
      { pattern: "〜ましょう", note_vi: "Đề nghị cùng làm việc gì đó." },
    ],
    alternatives: [
      { ja: "{今日|きょう}、{一緒|いっしょ}にランチでもどうですか。", vi: "Hôm nay mình đi ăn trưa cùng nhau không?", nuance_vi: "Thân mật hơn, dùng với đồng nghiệp cùng nhóm." },
    ],
    other_situations: [
      { situation_vi: "Từ chối lời rủ ăn trưa một cách lịch sự", ja: "お{誘|さそ}いありがとうございます。{今日|きょう}は{弁当|べんとう}があるので、また{今度|こんど}お{願|ねが}いします。", vi: "Cảm ơn anh đã rủ. Hôm nay tôi có mang cơm hộp, lần sau nhé." },
    ],
    drills: [
      { prompt_vi: "Rủ đồng nghiệp đi ăn trưa", model_ja: "{今日|きょう}の{昼食|ちゅうしょく}、いっしょにどうですか。", hint_vi: "Dùng 〜どうですか để rủ nhẹ nhàng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{十二時|じゅうにじ}に{待|ま}ち{合|あ}わせしませんか。", npc_vi: "Mình hẹn gặp lúc 12 giờ nhé?",
        options: [
          O("いいですね。ぜひ、お{願|ねが}いします。", "Hay đấy. Nhất định rồi ạ.", "best", "Nhận lời vui vẻ và rõ ràng.", null),
          O("いや、{結構|けっこう}です。", "Không, thôi ạ.", "poor", "Từ chối cộc lốc, nên nêu lý do hoặc hẹn lần khác.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "leave-request",
    category: "workplace",
    level_hint: "N4",
    title: "Xin nghỉ phép",
    context: "Nguyễn xin trưởng phòng nghỉ phép một ngày vì việc gia đình ở ナカシマ.",
    goal: "Xin nghỉ phép đúng quy trình, nêu lý do ngắn gọn và chuẩn bị việc bàn giao.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "部長", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、{来週|らいしゅう}の{金曜日|きんようび}に{有給|ゆうきゅう}{休暇|きゅうか}を{取|と}らせていただきたいのですが、よろしいでしょうか。", "Thưa trưởng phòng, tôi muốn xin nghỉ phép vào thứ sáu tuần sau, không biết có được không ạ?"),
      L("部長", "{金曜日|きんようび}ですか。{理由|りゆう}を{伺|うかが}ってもいいですか。", "Thứ sáu à? Tôi hỏi lý do được không?"),
      L("グエン", "{家族|かぞく}の{用事|ようじ}で、{地方|ちほう}へ{行|い}く{予定|よてい}があります。", "Tôi có việc gia đình, phải về quê."),
      L("部長", "わかりました。{引|ひ}き{継|つ}ぎ{資料|しりょう}は{準備|じゅんび}できていますか。", "Được rồi. Tài liệu bàn giao đã chuẩn bị xong chưa?"),
      L("グエン", "はい、{木曜日|もくようび}までに{作|つく}って{共有|きょうゆう}します。", "Vâng, tôi sẽ làm và chia sẻ trước thứ năm."),
      L("部長", "では、{休暇|きゅうか}の{申請|しんせい}を{出|だ}しておいてください。", "Vậy anh nộp đơn xin nghỉ phép trước nhé."),
    ],
    vocab_notes: [
      { term: "有給休暇", reading: "ゆうきゅうきゅうか", meaning_vi: "nghỉ phép có lương" },
      { term: "引き継ぎ", reading: "ひきつぎ", meaning_vi: "bàn giao công việc" },
      { term: "申請", reading: "しんせい", meaning_vi: "đơn đề nghị, thủ tục xin" },
      { term: "用事", reading: "ようじ", meaning_vi: "việc riêng" },
    ],
    grammar_notes: [
      { pattern: "〜ていただきたいのですが", note_vi: "Đề nghị một việc với người trên một cách rất lịch sự." },
      { pattern: "〜ておいてください", note_vi: "Nhờ làm trước một việc để chuẩn bị." },
    ],
    alternatives: [
      { ja: "{金曜日|きんようび}に{休|やす}みを{頂|いただ}けないでしょうか。", vi: "Thứ sáu tôi xin được nghỉ có được không ạ?", nuance_vi: "Lịch sự, dùng khi thỉnh cầu với cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Báo nghỉ đột xuất vì việc gấp", ja: "{急|きゅう}な{用事|ようじ}ができてしまい、{本日|ほんじつ}{休|やす}ませていただきたいのですが。", vi: "Đột nhiên có việc gấp nên hôm nay tôi xin được nghỉ." },
    ],
    drills: [
      { prompt_vi: "Xin nghỉ phép một ngày", model_ja: "{有給|ゆうきゅう}{休暇|きゅうか}を{取|と}らせていただきたいのですが。", hint_vi: "Mở đầu bằng 〜ていただきたいのですが." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{理由|りゆう}を{伺|うかが}ってもいいですか。", npc_vi: "Tôi hỏi lý do được không?",
        options: [
          O("{家族|かぞく}の{用事|ようじ}です。{引|ひ}き{継|つ}ぎ{資料|しりょう}は{木曜日|もくようび}までに{準備|じゅんび}します。", "Việc gia đình ạ. Tài liệu bàn giao tôi sẽ chuẩn bị trước thứ năm.", "best", "Nêu lý do ngắn gọn và cam kết việc bàn giao.", null),
          O("ちょっと、{遊|あそ}びに{行|い}きたいんです。", "Tôi muốn đi chơi chút.", "poor", "Lý do không nghiêm túc khi xin nghỉ, dễ bị đánh giá thiếu trách nhiệm.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "leave-office",
    category: "workplace",
    level_hint: "N5",
    title: "Chào khi ra về trước",
    context: "Chiều tối ở ナカシマ. Nguyễn về trước giờ, chào các đồng nghiệp còn ở lại.",
    goal: "Biết dùng câu chào khi về trước và đáp lại đúng.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "お{先|さき}に{失礼|しつれい}します。", "Tôi xin phép về trước ạ."),
      L("山田", "お{疲|つか}れさまでした。また{明日|あした}。", "Anh vất vả rồi. Hẹn mai nhé."),
      L("グエン", "{明日|あした}、よろしくお{願|ねが}いします。", "Mai nhờ anh giúp đỡ nhé."),
    ],
    vocab_notes: [
      { term: "お先に失礼します", reading: "おさきにしつれいします", meaning_vi: "Tôi xin phép về trước." },
      { term: "お疲れさまでした", reading: "おつかれさまでした", meaning_vi: "Anh/chị đã vất vả rồi." },
    ],
    grammar_notes: [
      { pattern: "〜ます（丁寧体）", note_vi: "Dạng lịch sự thông dụng trong văn phòng, dùng với đồng nghiệp và cấp trên." },
    ],
    alternatives: [
      { ja: "{本日|ほんじつ}はこれで{失礼|しつれい}いたします。", vi: "Hôm nay tôi xin phép về trước ạ.", nuance_vi: "Trang trọng hơn, hợp khi có cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Chào khi ra về cuối ngày", ja: "お{先|さき}に{失礼|しつれい}いたします。お{疲|つか}れさまでした。", vi: "Tôi xin phép về trước. Anh chị vất vả rồi." },
    ],
    drills: [
      { prompt_vi: "Chào khi về trước", model_ja: "お{先|さき}に{失礼|しつれい}します。", hint_vi: "Đây là câu chào chuẩn khi về trước đồng nghiệp." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "お{疲|つか}れさまです。", npc_vi: "Anh vất vả rồi.",
        options: [
          O("お{先|さき}に{失礼|しつれい}します。", "Tôi xin phép về trước ạ.", "best", "Đáp lại đúng mẫu câu.", null),
          O("じゃあね。", "Thôi nhé.", "poor", "Quá thân mật khi nói với đồng nghiệp trong công ty.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "book-table",
    category: "restaurant",
    level_hint: "N4",
    title: "Đặt bàn nhà hàng cho nhóm",
    context: "Nguyễn gọi đặt bàn cho bốn người để tiếp đối tác tối nay.",
    goal: "Đặt bàn qua điện thoại, hỏi chỗ ngồi và cung cấp tên.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "店員", role: "Nhân viên nhà hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "すみません、{今晩|こんばん}、{四人|よにん}で{予約|よやく}できますか。", "Xin lỗi, tối nay có thể đặt chỗ cho 4 người không ạ?"),
      L("店員", "{申|もう}し{訳|わけ}ございません。{今日|きょう}は{満席|まんせき}なのですが、{八時|はちじ}からでしたらご{案内|あんない}できます。", "Thành thật xin lỗi, hôm nay đã kín chỗ. Nhưng từ 8 giờ thì tôi có thể sắp xếp cho quý khách ạ."),
      L("グエン", "{八時|はちじ}ですね。{窓側|まどがわ}の{席|せき}は{空|あ}いていますか。", "8 giờ nhé. Ghế cạnh cửa sổ còn trống không ạ?"),
      L("店員", "はい、{空|あ}いております。お{名前|なまえ}を{伺|うかが}ってもよろしいでしょうか。", "Vâng, còn trống ạ. Cho tôi xin tên của quý khách được không ạ?"),
      L("グエン", "グエンです。よろしくお{願|ねが}いします。", "Tôi tên Nguyễn. Mong được giúp đỡ."),
    ],
    vocab_notes: [
      { term: "満席", reading: "まんせき", meaning_vi: "kín chỗ" },
      { term: "窓側の席", reading: "まどがわのせき", meaning_vi: "ghế cạnh cửa sổ" },
      { term: "案内", reading: "あんない", meaning_vi: "sắp xếp chỗ, dẫn đường" },
      { term: "予約", reading: "よやく", meaning_vi: "đặt trước" },
    ],
    grammar_notes: [
      { pattern: "〜からでしたら", note_vi: "Đề nghị lựa chọn thay thế một cách mềm mỏng." },
      { pattern: "〜ていますか（空いていますか）", note_vi: "Hỏi trạng thái hiện tại." },
    ],
    alternatives: [
      { ja: "{四名|よんめい}で{予約|よやく}をお{願|ねが}いしたいのですが。", vi: "Tôi muốn đặt chỗ cho 4 người.", nuance_vi: "Trang trọng, dùng khi gọi đặt bàn." },
    ],
    other_situations: [
      { situation_vi: "Hỏi thêm yêu cầu khi đặt bàn", ja: "{個室|こしつ}は{空|あ}いておりますでしょうか。", vi: "Còn phòng riêng không ạ?" },
    ],
    drills: [
      { prompt_vi: "Đặt bàn 4 người tối nay", model_ja: "{今晩|こんばん}、{四人|よにん}で{予約|よやく}できますか。", hint_vi: "Nói số người và thời điểm trước." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "お{名前|なまえ}を{伺|うかが}ってもよろしいでしょうか。", npc_vi: "Cho tôi xin tên được không ạ?",
        options: [
          O("グエンです。{八時|はちじ}でお{願|ねが}いします。", "Tôi tên Nguyễn. Cho tôi 8 giờ nhé.", "best", "Cung cấp tên và xác nhận giờ, rất rõ ràng.", null),
          O("{早|はや}くして。", "Nhanh lên.", "poor", "Thiếu lịch sự với nhân viên nhà hàng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "sick-day-call",
    category: "hospital",
    level_hint: "N4",
    title: "Báo nghỉ ốm cho quản lý",
    context: "Sáng thứ ba, Nguyễn bị sốt và gọi báo với quản lý Kacho trước giờ làm.",
    goal: "Báo nghỉ ốm rõ ràng, nêu tình trạng và hẹn báo lại ngày kế.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "課長", role: "Quản lý" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{課長|かちょう}、おはようございます。{今日|きょう}は{休|やす}みをいただきたいのですが。", "Chào trưởng nhóm. Hôm nay tôi xin nghỉ được không ạ?"),
      L("課長", "どうしましたか。", "Có chuyện gì vậy?"),
      L("グエン", "{昨夜|ゆうべ}から{熱|ねつ}があって、{病院|びょういん}に{行|い}く{予定|よてい}です。", "Từ tối qua tôi bị sốt, tôi định đi khám bệnh."),
      L("課長", "それは{大変|たいへん}ですね。{無理|むり}をしないで、ゆっくり{休|やす}んでください。", "Vậy à, vất vả quá. Đừng cố quá, cứ nghỉ ngơi cho khỏe."),
      L("グエン", "ありがとうございます。{明日|あした}の{様子|ようす}をまた{連絡|れんらく}します。", "Cảm ơn anh. Ngày mai tôi sẽ báo lại tình hình."),
    ],
    vocab_notes: [
      { term: "熱", reading: "ねつ", meaning_vi: "sốt" },
      { term: "病院", reading: "びょういん", meaning_vi: "bệnh viện" },
      { term: "無理をしない", reading: "むりをしない", meaning_vi: "đừng cố quá sức" },
      { term: "様子", reading: "ようす", meaning_vi: "tình hình" },
    ],
    grammar_notes: [
      { pattern: "〜ていただきたいのですが", note_vi: "Xin phép nghỉ một cách lịch sự." },
      { pattern: "〜ないで", note_vi: "Nói \"đừng làm gì mà vẫn ...\"." },
    ],
    alternatives: [
      { ja: "{体調|たいちょう}が{優|すぐ}れないため、{本日|ほんじつ}はお{休|やす}みさせていただきます。", vi: "Vì sức khỏe không tốt, hôm nay tôi xin phép nghỉ ạ.", nuance_vi: "Trang trọng, dùng khi báo nghỉ bằng văn bản hoặc điện thoại." },
    ],
    other_situations: [
      { situation_vi: "Hỏi quản lý khi ốm vẫn cần việc gấp", ja: "{体調|たいちょう}が{悪|わる}いのですが、{急|きゅう}ぎの{仕事|しごと}だけ{先|さき}に{確認|かくにん}させていただけますか。", vi: "Tôi không khỏe, nhưng xin phép kiểm tra trước việc gấp được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Báo nghỉ vì bị sốt", model_ja: "{熱|ねつ}があるので、{今日|きょう}は{休|やす}みをいただきたいのですが。", hint_vi: "Nêu lý do ngắn gọn rồi mới xin nghỉ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どうしましたか。", npc_vi: "Có chuyện gì vậy?",
        options: [
          O("{昨夜|ゆうべ}から{熱|ねつ}があって、{病院|びょういん}に{行|い}きます。", "Từ tối qua tôi bị sốt, tôi sẽ đi bệnh viện.", "best", "Nêu tình trạng và việc sẽ làm, quản lý nắm được tình hình.", null),
          O("ちょっと、{疲|つか}れただけです。", "Chỉ hơi mệt thôi.", "poor", "Lý do mơ hồ khi xin nghỉ; nên nói rõ tình trạng và kế hoạch.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "buy-office-supplies",
    category: "shopping",
    level_hint: "N5",
    title: "Mua văn phòng phẩm",
    context: "Nguyễn ghé cửa hàng văn phòng phẩm gần công ty để mua bút cho nhóm.",
    goal: "Hỏi mua hàng, chọn loại, và trả lời về gói quà và thanh toán.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "店員", role: "Nhân viên bán hàng" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、ボールペンはありますか。", "Xin lỗi, có bút bi không ạ?"),
      L("店員", "はい、こちらにございます。{何色|なにいろ}になさいますか。", "Vâng, có ở đây ạ. Quý khách chọn màu nào ạ?"),
      L("グエン", "{黒|くろ}を{十本|じゅっぽん}ください。", "Cho tôi 10 cây màu đen."),
      L("店員", "かしこまりました。{包装|ほうそう}は{必要|ひつよう}ですか。", "Vâng ạ. Quý khách có cần gói không ạ?"),
      L("グエン", "いいえ、{大丈夫|だいじょうぶ}です。{会計|かいけい}はこちらでいいですか。", "Không cần đâu ạ. Thanh toán ở đây được chứ ạ?"),
      L("店員", "はい、{合計|ごうけい}で{千円|せんえん}になります。", "Vâng, tổng cộng là 1.000 yên ạ."),
    ],
    vocab_notes: [
      { term: "包装", reading: "ほうそう", meaning_vi: "gói quà" },
      { term: "会計", reading: "かいけい", meaning_vi: "thanh toán" },
      { term: "必要", reading: "ひつよう", meaning_vi: "cần thiết" },
      { term: "合計", reading: "ごうけい", meaning_vi: "tổng cộng" },
    ],
    grammar_notes: [
      { pattern: "〜をください", note_vi: "Cách gọi món hay mua hàng cơ bản, lịch sự." },
      { pattern: "〜になさいますか", note_vi: "Cách nhân viên hỏi khách lựa chọn, lịch sự hơn 〜にしますか." },
    ],
    alternatives: [
      { ja: "{黒|くろ}を{十本|じゅっぽん}{頂|いただ}けますか。", vi: "Cho tôi mua 10 cây màu đen được không ạ?", nuance_vi: "Lịch sự hơn 〜をください khi nói với người lớn tuổi hơn." },
    ],
    other_situations: [
      { situation_vi: "Hỏi có hóa đơn công ty không", ja: "{領収書|りょうしゅうしょ}をお{願|ねが}いできますか。", vi: "Cho tôi xin hóa đơn được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Mua 10 cây bút màu đen", model_ja: "{黒|くろ}を{十本|じゅっぽん}ください。", hint_vi: "Nói màu trước, rồi số lượng." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{包装|ほうそう}は{必要|ひつよう}ですか。", npc_vi: "Quý khách có cần gói không ạ?",
        options: [
          O("いいえ、{大丈夫|だいじょうぶ}です。", "Không, không cần đâu ạ.", "best", "Trả lời lịch sự và đủ ý.", null),
          O("いらない。", "Không cần.", "poor", "Cộc lốc với nhân viên bán hàng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "train-delay-arrive",
    category: "transport-life",
    level_hint: "N4",
    title: "Báo tàu điện trễ và đến muộn",
    context: "Buổi sáng, tàu điện Nguyễn đi bị chậm vì sự cố. Anh báo cho đồng nghiệp Yamada đang chờ ở công ty.",
    goal: "Báo đến muộn do tàu trễ, nêu thời gian dự kiến và hẹn báo lại khi đến nơi.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、{電車|でんしゃ}が{遅|おく}れていて、{十分|じゅっぷん}ほど{遅|おく}れそうです。", "Xin lỗi, tàu điện bị chậm nên tôi có thể đến trễ khoảng 10 phút."),
      L("山田", "{事故|じこ}ですか。{大丈夫|だいじょうぶ}ですか。", "Có tai nạn à? Anh ổn chứ?"),
      L("グエン", "{人身事故|じんしんじこ}で{止|と}まっているそうです。{到着|とうちゃく}は{九時半|くじはん}ごろになりそうです。", "Nghe nói dừng vì sự cố người. Có lẽ tôi đến khoảng 9 giờ rưỡi."),
      L("山田", "わかりました。{会議|かいぎ}は{少|すこ}し{待|ま}ってもらいますね。", "Được rồi. Chúng ta sẽ đợi họp một chút nhé."),
      L("グエン", "{申|もう}し{訳|わけ}ありません。{着|つ}いたらすぐに{連絡|れんらく}します。", "Thành thật xin lỗi. Đến nơi tôi sẽ liên lạc ngay."),
    ],
    vocab_notes: [
      { term: "人身事故", reading: "じんしんじこ", meaning_vi: "sự cố tàu do va chạm người" },
      { term: "到着", reading: "とうちゃく", meaning_vi: "đến nơi" },
      { term: "遅れる", reading: "おくれる", meaning_vi: "trễ, chậm" },
      { term: "止まる", reading: "とまる", meaning_vi: "dừng lại" },
    ],
    grammar_notes: [
      { pattern: "〜そうです（伝聞）", note_vi: "Nói điều nghe được từ người khác." },
      { pattern: "〜てもらいます", note_vi: "Nói việc người khác sẽ làm cho mình, dùng khi nhờ người khác đợi." },
    ],
    alternatives: [
      { ja: "{電車|でんしゃ}の{遅延|ちえん}により、{十分|じゅっぷん}ほど{遅|おく}れる{見込|みこ}みです。", vi: "Do tàu chậm, dự kiến tôi đến trễ khoảng 10 phút.", nuance_vi: "Trang trọng, hợp khi báo bằng văn bản." },
    ],
    other_situations: [
      { situation_vi: "Báo trễ hẹn với khách hàng", ja: "{電車|でんしゃ}の{遅延|ちえん}のため、{少|すこ}しお{時間|じかん}をいただくことになりそうです。", vi: "Do tàu chậm, có lẽ tôi cần thêm chút thời gian ạ." },
    ],
    drills: [
      { prompt_vi: "Báo tàu bị trễ", model_ja: "{電車|でんしゃ}が{遅|おく}れていて、{十分|じゅっぷん}ほど{遅|おく}れそうです。", hint_vi: "Nêu nguyên nhân trước, rồi mới nêu thời gian trễ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今|いま}、どこですか。", npc_vi: "Bây giờ anh đang ở đâu?",
        options: [
          O("{駅|えき}に{着|つ}いたところです。{到着|とうちゃく}は{十分|じゅっぷん}ほど{遅|おく}れそうです。", "Tôi vừa đến ga. Dự kiến đến trễ khoảng 10 phút.", "best", "Nêu vị trí và thời gian dự kiến, rất rõ ràng.", null),
          O("{知|し}りません。", "Không biết.", "poor", "Không cung cấp thông tin nên người nghe không biết cần làm gì.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "email-thanks-visit",
    category: "email",
    level_hint: "N4",
    title: "Soạn email cảm ơn sau buổi gặp khách",
    context: "Sau buổi gặp khách hàng ở ナカシマ, Nguyễn soạn email cảm ơn và nhờ trưởng nhóm Tanaka xem trước.",
    goal: "Soạn email cảm ơn đúng cấu trúc: tiêu đề, lời cảm ơn, nội dung tiếp theo.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{田中|たなか}さん、{先日|せんじつ}の{訪問|ほうもん}のお{礼|れい}メールの{下書|したが}きを{作|つく}りました。{確認|かくにん}していただけますか。", "Anh Tanaka, tôi đã soạn bản nháp email cảm ơn về chuyến thăm hôm trước. Anh xem giúp tôi được không ạ?"),
      L("田中", "ありがとうございます。{件名|けんめい}は{何|なに}にしましたか。", "Cảm ơn em. Tiêu đề em đặt là gì?"),
      L("グエン", "「{先日|せんじつ}のご{訪問|ほうもん}のお{礼|れい}」です。", "Là \"Cảm ơn về chuyến thăm hôm trước\" ạ."),
      L("田中", "いいですね。{本文|ほんぶん}に、{次回|じかい}の{打|う}ち{合|あ}わせの{日程|にってい}も{入|い}れてください。", "Được đấy. Trong nội dung, em thêm lịch buổi họp kế tiếp nhé."),
      L("グエン", "わかりました。{午後|ごご}に{修正|しゅうせい}して、{送信|そうしん}します。", "Vâng ạ. Chiều nay em sửa rồi gửi đi."),
      L("田中", "はい、お{願|ねが}いします。", "Được, nhờ em nhé."),
    ],
    vocab_notes: [
      { term: "件名", reading: "けんめい", meaning_vi: "tiêu đề email" },
      { term: "本文", reading: "ほんぶん", meaning_vi: "nội dung chính của email" },
      { term: "下書き", reading: "したがき", meaning_vi: "bản nháp" },
      { term: "送信", reading: "そうしん", meaning_vi: "gửi đi" },
    ],
    grammar_notes: [
      { pattern: "〜ていただけますか", note_vi: "Nhờ người trên xem hoặc làm giúp một cách lịch sự." },
      { pattern: "〜てください", note_vi: "Yêu cầu nhẹ nhàng khi nói với người có vai trò hướng dẫn." },
    ],
    alternatives: [
      { ja: "{先日|せんじつ}はお{忙|いそが}しい{中|なか}、{貴重|きちょう}なお{時間|じかん}をいただき、{誠|まこと}にありがとうございました。", vi: "Hôm trước cảm ơn anh/chị đã dành thời gian quý báu trong lúc bận rộn.", nuance_vi: "Mở đầu email cảm ơn trang trọng." },
    ],
    other_situations: [
      { situation_vi: "Kết thúc email với chữ ký đầy đủ", ja: "{今後|こんご}ともどうぞよろしくお{願|ねが}いいたします。", vi: "Từ nay mong tiếp tục được giúp đỡ." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn khách sau chuyến thăm", model_ja: "{先日|せんじつ}は{貴重|きちょう}なお{時間|じかん}をいただき、{誠|まこと}にありがとうございました。", hint_vi: "Mở đầu email bằng cảm ơn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{件名|けんめい}は{何|なに}にしましたか。", npc_vi: "Tiêu đề em đặt là gì?",
        options: [
          O("「{先日|せんじつ}のご{訪問|ほうもん}のお{礼|れい}」にしました。", "Em đặt là \"Cảm ơn về chuyến thăm hôm trước\" ạ.", "best", "Tiêu đề rõ ràng, nói đúng mục đích email.", null),
          O("わかりません。", "Không biết ạ.", "poor", "Thiếu chuẩn bị; nên tự đặt tiêu đề trước khi hỏi ý kiến.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "nomikai-invite",
    category: "friends",
    level_hint: "N4",
    title: "Rủ đi tiệc nhậu cuối tuần",
    context: "Trong giờ nghỉ, Yamada rủ Nguyễn đi nhậu cùng nhóm vào thứ sáu tuần này ở ナカシマ.",
    goal: "Nhận lời hoặc từ chối lời rủ đi nhậu một cách tự nhiên, hỏi giờ và địa điểm.",
    characters: [
      { name: "山田", role: "Đồng nghiệp" },
      { name: "グエン", role: "Đồng nghiệp" },
    ],
    politeness: "casual",
    lines: [
      L("山田", "グエンさん、{今度|こんど}の{金曜日|きんようび}、{飲|の}み{会|かい}があるんですけど、{来|き}ませんか。", "Anh Nguyễn, thứ sáu này có tiệc nhậu đấy, anh đi không?"),
      L("グエン", "{楽|たの}しそうですね。{行|い}きたいです。{何時|なんじ}からですか。", "Vui đấy nhỉ. Tôi muốn đi. Mấy giờ vậy ạ?"),
      L("山田", "{七時|しちじ}からです。{場所|ばしょ}は{駅|えき}の{近|ちか}くの{居酒屋|いざかや}です。", "Từ 7 giờ. Địa điểm là quán nhậu gần ga."),
      L("グエン", "いいですね。{参加|さんか}させてください。", "Hay đấy. Cho tôi tham gia nhé."),
      L("山田", "{了解|りょうかい}です。{楽|たの}しみましょう！", "Được rồi. Cùng vui nhé!"),
    ],
    vocab_notes: [
      { term: "飲み会", reading: "のみかい", meaning_vi: "tiệc nhậu, liên hoan" },
      { term: "居酒屋", reading: "いざかや", meaning_vi: "quán nhậu kiểu Nhật" },
      { term: "参加", reading: "さんか", meaning_vi: "tham gia" },
      { term: "了解", reading: "りょうかい", meaning_vi: "đã rõ" },
    ],
    grammar_notes: [
      { pattern: "〜んですけど", note_vi: "Mở đầu nhẹ nhàng khi rủ hoặc nói về việc gì đó." },
      { pattern: "〜させてください", note_vi: "Xin được làm việc gì đó, mang tính lịch sự." },
    ],
    alternatives: [
      { ja: "{今度|こんど}の{金曜日|きんようび}、{一緒|いっしょ}に{飲|の}みに{行|い}きませんか。", vi: "Thứ sáu này mình đi nhậu cùng nhau không?", nuance_vi: "Rủ rõ ràng, thân thiện." },
    ],
    other_situations: [
      { situation_vi: "Từ chối lời rủ đi nhậu một cách lịch sự", ja: "{誘|さそ}ってくれてありがとう。{今回|こんかい}は{都合|つごう}が{悪|わる}いので、また{次|つぎ}お{願|ねが}いします。", vi: "Cảm ơn đã rủ. Lần này mình không tiện, lần sau nhé." },
    ],
    drills: [
      { prompt_vi: "Rủ đi nhậu thứ sáu", model_ja: "{今度|こんど}の{金曜日|きんようび}、{飲|の}み{会|かい}があるんですけど、{来|き}ませんか。", hint_vi: "Dùng 〜ませんか để rủ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{来|き}ませんか。", npc_vi: "Đi không?",
        options: [
          O("{行|い}きます！{何時|なんじ}からですか。", "Đi! Mấy giờ vậy?", "best", "Nhận lời vui vẻ và hỏi thêm thông tin.", null),
          O("{無理|むり}です。", "Không được.", "poor", "Từ chối thẳng; nên nêu lý do hoặc hẹn lần khác để giữ quan hệ.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
