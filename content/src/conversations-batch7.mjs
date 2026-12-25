// Lô hội thoại 7 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch7 = [
  {
    key: "life-overtime-report",
    category: "workplace",
    level_hint: "N3",
    title: "Báo trưởng nhóm sẽ làm thêm giờ",
    context: "Chiều muộn ở ナカシマ. Nguyễn chưa xong bản tài liệu phải gửi vào sáng mai nên cần báo trưởng nhóm Tanaka.",
    goal: "Xin phép làm thêm giờ, nêu lý do và thời gian dự kiến xong.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{今日|きょう}は{少|すこ}し{残業|ざんぎょう}してもよろしいでしょうか。", "Anh Tanaka, hôm nay em xin phép làm thêm một chút được không ạ?"),
      L("田中", "{何|なに}かありましたか。", "Có chuyện gì sao?"),
      L("グエン", "{明日|あした}の{朝|あさ}に{送|おく}る{資料|しりょう}が、まだ{終|お}わっていないんです。", "Tài liệu phải gửi sáng mai em vẫn chưa làm xong ạ."),
      L("田中", "そうですか。{何時|なんじ}ごろまでかかりそうですか。", "Vậy à. Em nghĩ phải đến khoảng mấy giờ?"),
      L("グエン", "{七時|しちじ}ごろには{終|お}わる{予定|よてい}です。", "Em dự kiến xong vào khoảng 7 giờ ạ."),
      L("田中", "{分|わ}かりました。{無理|むり}はしないでくださいね。{手伝|てつだ}うことがあれば{言|い}ってください。", "Anh hiểu rồi. Đừng cố quá nhé. Cần giúp gì thì cứ nói."),
      L("グエン", "ありがとうございます。{終|お}わったら、ご{報告|ほうこく}します。", "Em cảm ơn anh. Xong em sẽ báo lại ạ."),
    ],
    vocab_notes: [
      { term: "残業", reading: "ざんぎょう", meaning_vi: "làm thêm giờ" },
      { term: "予定", reading: "よてい", meaning_vi: "dự định, kế hoạch" },
      { term: "無理をする", reading: "むりをする", meaning_vi: "cố quá sức" },
      { term: "報告", reading: "ほうこく", meaning_vi: "báo cáo" },
    ],
    grammar_notes: [
      { pattern: "〜てもよろしいでしょうか", note_vi: "Xin phép một cách lịch sự, trang trọng hơn 〜てもいいですか." },
      { pattern: "〜そうですか（かかりそう）", note_vi: "Thể ます bỏ ます + そう: phỏng đoán điều có vẻ sẽ xảy ra." },
    ],
    alternatives: [
      { ja: "{申|もう}し{訳|わけ}ありませんが、{資料|しりょう}の{件|けん}で{一時間|いちじかん}ほど{残|のこ}らせていただきます。", vi: "Xin lỗi, vì việc tài liệu nên em xin phép ở lại khoảng một tiếng.", nuance_vi: "Dùng 残らせていただきます khi báo với cấp trên một cách khiêm nhường." },
    ],
    other_situations: [
      { situation_vi: "Báo đã làm xong sau khi làm thêm", ja: "{資料|しりょう}が{終|お}わりましたので、お{先|さき}に{失礼|しつれい}します。", vi: "Em đã xong tài liệu nên xin phép về trước ạ." },
    ],
    drills: [
      { prompt_vi: "Xin phép làm thêm giờ", model_ja: "{今日|きょう}は{少|すこ}し{残業|ざんぎょう}してもよろしいでしょうか。", hint_vi: "Dùng 〜てもよろしいでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{何時|なんじ}ごろまでかかりそうですか。", npc_vi: "Em nghĩ phải đến khoảng mấy giờ?",
        options: [
          O("{七時|しちじ}ごろには{終|お}わる{予定|よてい}です。", "Em dự kiến xong vào khoảng 7 giờ ạ.", "best", "Nêu mốc thời gian cụ thể giúp cấp trên dễ nắm tình hình.", null),
          O("さあ、{分|わ}かりません。", "Chà, em không biết.", "poor", "Trả lời bỏ lửng khiến cấp trên lo; nên đưa ra thời gian dự kiến.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-overtime-leave-early",
    category: "workplace",
    level_hint: "N4",
    title: "Xong việc, hỏi có nên về không",
    context: "Việc trong ngày đã xong sớm. Nguyễn hỏi chị Sato xem còn việc gì không trước khi về.",
    goal: "Báo đã xong việc, đề nghị giúp thêm và chào khi về trước.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Đàn chị" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、{今日|きょう}の{仕事|しごと}は{全部|ぜんぶ}{終|お}わりました。", "Chị Sato, việc hôm nay em làm xong hết rồi ạ."),
      L("佐藤", "{早|はや}いですね。お{疲|つか}れ{様|さま}です。", "Nhanh nhỉ. Em vất vả rồi."),
      L("グエン", "{何|なに}か{手伝|てつだ}うことはありますか。", "Còn việc gì em phụ được không ạ?"),
      L("佐藤", "いいえ、{大丈夫|だいじょうぶ}ですよ。{今日|きょう}は{帰|かえ}ってください。", "Không, ổn cả. Hôm nay em về đi."),
      L("グエン", "では、{帰|かえ}ったほうがいいですか。", "Vậy em nên về ạ?"),
      L("佐藤", "はい。{休|やす}める{時|とき}に{休|やす}んだほうがいいですよ。", "Ừ. Lúc nghỉ được thì nên nghỉ."),
      L("グエン", "ありがとうございます。お{先|さき}に{失礼|しつれい}します。", "Em cảm ơn chị. Em xin phép về trước ạ."),
    ],
    vocab_notes: [
      { term: "全部", reading: "ぜんぶ", meaning_vi: "toàn bộ, tất cả" },
      { term: "手伝う", reading: "てつだう", meaning_vi: "giúp đỡ" },
      { term: "お先に失礼します", reading: "おさきにしつれいします", meaning_vi: "tôi xin phép về trước" },
    ],
    grammar_notes: [
      { pattern: "〜たほうがいい", note_vi: "Khuyên hoặc hỏi xem nên làm gì." },
    ],
    alternatives: [
      { ja: "ほかに{何|なに}もなければ、これで{失礼|しつれい}してもいいですか。", vi: "Nếu không còn việc gì khác, em xin phép về được không ạ?", nuance_vi: "Xin phép về một cách nhẹ nhàng." },
    ],
    other_situations: [
      { situation_vi: "Đáp lại người về trước", ja: "お{疲|つか}れ{様|さま}でした。また{明日|あした}。", vi: "Bạn vất vả rồi. Hẹn mai gặp." },
    ],
    drills: [
      { prompt_vi: "Hỏi còn việc gì cần giúp không", model_ja: "{何|なに}か{手伝|てつだ}うことはありますか。", hint_vi: "Dùng 何か〜ことはありますか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今日|きょう}はもう{帰|かえ}っていいですよ。", npc_vi: "Hôm nay em về được rồi đấy.",
        options: [
          O("ありがとうございます。では、お{先|さき}に{失礼|しつれい}します。", "Em cảm ơn. Vậy em xin phép về trước ạ.", "best", "Cảm ơn rồi chào đúng kiểu công sở khi về trước.", null),
          O("じゃあね、バイバイ。", "Thế nhé, bai bai.", "poor", "Quá suồng sã với đàn chị ở công ty.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-welcome-greet-newcomer",
    category: "boss-colleague",
    level_hint: "N4",
    title: "Chào đồng nghiệp mới ở tiệc chào mừng",
    context: "Tiệc chào mừng của phòng. Nguyễn đến bắt chuyện với Kobayashi, người vừa vào công ty tuần này.",
    goal: "Tự giới thiệu, hỏi thăm nhẹ nhàng và tỏ ý sẵn sàng giúp đỡ.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "小林", role: "Nhân viên mới" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{小林|こばやし}さん、ご{入社|にゅうしゃ}おめでとうございます。", "Anh Kobayashi, chúc mừng anh vào công ty."),
      L("小林", "ありがとうございます。{今週|こんしゅう}から{営業部|えいぎょうぶ}に{入|はい}りました。", "Cảm ơn anh. Tôi vào phòng kinh doanh từ tuần này."),
      L("グエン", "{設計部|せっけいぶ}のグエンです。どうぞよろしくお{願|ねが}いします。", "Tôi là Nguyễn ở phòng thiết kế. Rất mong được giúp đỡ."),
      L("小林", "こちらこそ、よろしくお{願|ねが}いします。", "Chính tôi mới mong được anh giúp đỡ."),
      L("グエン", "{会社|かいしゃ}には{慣|な}れましたか。", "Anh đã quen với công ty chưa?"),
      L("小林", "まだ{少|すこ}し{緊張|きんちょう}しています。", "Tôi vẫn còn hơi căng thẳng."),
      L("グエン", "{分|わ}からないことがあったら、{何|なん}でも{聞|き}いてくださいね。", "Có gì không hiểu thì cứ hỏi nhé."),
      L("小林", "はい、{心強|こころづよ}いです。", "Vâng, nghe vậy tôi yên tâm lắm."),
    ],
    vocab_notes: [
      { term: "入社", reading: "にゅうしゃ", meaning_vi: "vào công ty" },
      { term: "緊張", reading: "きんちょう", meaning_vi: "căng thẳng, hồi hộp" },
      { term: "慣れる", reading: "なれる", meaning_vi: "quen" },
      { term: "心強い", reading: "こころづよい", meaning_vi: "yên tâm, vững dạ" },
    ],
    grammar_notes: [
      { pattern: "〜たら、何でも聞いてください", note_vi: "Đặt điều kiện với たら rồi mời người khác hỏi." },
    ],
    alternatives: [
      { ja: "これから{一緒|いっしょ}に{頑張|がんば}りましょう。", vi: "Từ giờ chúng ta cùng cố gắng nhé.", nuance_vi: "Thân thiện, hợp khi nói với người mới cùng lứa." },
    ],
    other_situations: [
      { situation_vi: "Hỏi người mới quê ở đâu", ja: "ご{出身|しゅっしん}はどちらですか。", vi: "Quê anh ở đâu vậy ạ?" },
    ],
    drills: [
      { prompt_vi: "Mời người mới cứ hỏi khi không hiểu", model_ja: "{分|わ}からないことがあったら、{何|なん}でも{聞|き}いてください。", hint_vi: "Dùng 〜たら." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今週|こんしゅう}から{入|はい}りました。よろしくお{願|ねが}いします。", npc_vi: "Tôi vào từ tuần này. Mong được giúp đỡ.",
        options: [
          O("こちらこそ、よろしくお{願|ねが}いします。", "Chính tôi mới mong được giúp đỡ.", "best", "Đáp lại lời chào đúng mực và thân thiện.", null),
          O("ふうん、そうなんだ。", "Ừm, vậy à.", "poor", "Hờ hững và suồng sã, người mới dễ thấy lạc lõng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-welcome-pour-drink",
    category: "boss-colleague",
    level_hint: "N3",
    title: "Được trưởng phòng rót đồ uống",
    context: "Trong tiệc chào mừng, trưởng phòng Yamada đến rót đồ uống cho Nguyễn. Nguyễn không uống được rượu.",
    goal: "Nhận lời mời rót một cách lễ phép, nói khéo mình không uống rượu và rót lại cho cấp trên.",
    characters: [
      { name: "山田", role: "Trưởng phòng" },
      { name: "グエン", role: "Nhân viên" },
    ],
    politeness: "mixed",
    lines: [
      L("山田", "グエンさん、{一杯|いっぱい}どうですか。", "Nguyễn, làm một ly nhé?"),
      L("グエン", "ありがとうございます。{実|じつ}は、お{酒|さけ}はあまり{飲|の}めないんです。", "Em cảm ơn anh. Thật ra em không uống được rượu mấy ạ."),
      L("山田", "あ、そうなんだ。じゃあ、ウーロン{茶|ちゃ}にする？", "À, vậy à. Thế uống trà ô long nhé?"),
      L("グエン", "はい、ウーロン{茶|ちゃ}をいただきます。", "Vâng, em xin trà ô long ạ."),
      L("山田", "はい、どうぞ。{今日|きょう}はゆっくり{楽|たの}しんでね。", "Đây, mời em. Hôm nay cứ thoải mái vui nhé."),
      L("グエン", "{恐|おそ}れ{入|い}ります。{部長|ぶちょう}にもお{注|つ}ぎします。", "Em ngại quá ạ. Em xin rót cho trưởng phòng nữa."),
      L("山田", "お、ありがとう。じゃあ、{少|すこ}しだけもらおうかな。", "Ồ, cảm ơn. Vậy anh xin một chút thôi."),
    ],
    vocab_notes: [
      { term: "注ぐ", reading: "つぐ", meaning_vi: "rót (đồ uống)" },
      { term: "実は", reading: "じつは", meaning_vi: "thật ra là" },
      { term: "恐れ入ります", reading: "おそれいります", meaning_vi: "xin cảm ơn, ngại quá (khiêm nhường)" },
      { term: "一杯", reading: "いっぱい", meaning_vi: "một ly" },
    ],
    grammar_notes: [
      { pattern: "お〜します（お注ぎします）", note_vi: "Khiêm nhường ngữ: mình làm việc gì cho người trên." },
      { pattern: "〜んです", note_vi: "Giải thích lý do, hoàn cảnh một cách mềm mại." },
    ],
    alternatives: [
      { ja: "せっかくですが、お{酒|さけ}は{遠慮|えんりょ}させてください。", vi: "Anh đã có lòng mời, nhưng em xin phép không uống rượu ạ.", nuance_vi: "Từ chối lịch sự, có ghi nhận lòng tốt của người mời." },
    ],
    other_situations: [
      { situation_vi: "Thấy ly của cấp trên đã cạn", ja: "お{飲|の}み{物|もの}は{何|なに}になさいますか。", vi: "Anh dùng đồ uống gì tiếp ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói khéo mình không uống được rượu", model_ja: "{実|じつ}は、お{酒|さけ}はあまり{飲|の}めないんです。", hint_vi: "Mở đầu bằng 実は và kết bằng んです." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{一杯|いっぱい}どうですか。", npc_vi: "Làm một ly nhé?",
        options: [
          O("ありがとうございます。では、ウーロン{茶|ちゃ}をいただけますか。", "Em cảm ơn. Vậy cho em xin trà ô long được không ạ?", "best", "Cảm ơn trước rồi chọn thức uống khác, không làm mất lòng.", null),
          O("いや、いりません。", "Thôi, không cần đâu.", "poor", "Từ chối cụt lủn với cấp trên; nên cảm ơn và nói lý do.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-transfer-farewell",
    category: "boss-colleague",
    level_hint: "N3",
    title: "Chào tạm biệt phòng khi được điều chuyển",
    context: "Sato được chuyển sang chi nhánh Osaka từ tháng sau và chào cả phòng trong buổi họp sáng.",
    goal: "Thông báo điều chuyển, cảm ơn mọi người và nghe lời chúc.",
    characters: [
      { name: "佐藤", role: "Người được điều chuyển" },
      { name: "部長", role: "Trưởng phòng" },
      { name: "グエン", role: "Đồng nghiệp" },
    ],
    politeness: "keigo",
    lines: [
      L("部長", "{佐藤|さとう}さんから{一言|ひとこと}お{願|ねが}いします。", "Mời chị Sato nói đôi lời."),
      L("佐藤", "{来月|らいげつ}から{大阪|おおさか}{支社|ししゃ}へ{異動|いどう}することになりました。", "Từ tháng sau tôi được chuyển sang chi nhánh Osaka."),
      L("佐藤", "この{部署|ぶしょ}では{三年間|さんねんかん}、{本当|ほんとう}にお{世話|せわ}になりました。", "Ba năm ở bộ phận này, tôi thật sự được mọi người giúp đỡ rất nhiều."),
      L("佐藤", "{皆様|みなさま}に{教|おし}えていただいたことを、{新|あたら}しい{職場|しょくば}でも{活|い}かしてまいります。", "Những điều được mọi người chỉ dạy, tôi sẽ phát huy ở nơi làm việc mới."),
      L("部長", "{向|む}こうでも{活躍|かつやく}を{期待|きたい}しています。", "Mong chị cũng sẽ tỏa sáng ở bên đó."),
      L("グエン", "{佐藤|さとう}さん、いろいろとありがとうございました。どうかお{元気|げんき}で。", "Chị Sato, cảm ơn chị về mọi điều. Chị giữ gìn sức khỏe nhé."),
      L("佐藤", "ありがとうございます。{大阪|おおさか}にいらっしゃる{時|とき}は、ぜひ{声|こえ}をかけてください。", "Cảm ơn em. Khi nào đến Osaka nhớ gọi chị nhé."),
    ],
    vocab_notes: [
      { term: "異動", reading: "いどう", meaning_vi: "điều chuyển công tác" },
      { term: "支社", reading: "ししゃ", meaning_vi: "chi nhánh" },
      { term: "お世話になる", reading: "おせわになる", meaning_vi: "được giúp đỡ" },
      { term: "活躍", reading: "かつやく", meaning_vi: "hoạt động nổi bật, tỏa sáng" },
    ],
    grammar_notes: [
      { pattern: "〜ことになりました", note_vi: "Thông báo một quyết định, thường do tổ chức quyết định." },
      { pattern: "〜てまいります", note_vi: "Khiêm nhường ngữ của 〜ていきます, dùng khi phát biểu trang trọng." },
    ],
    alternatives: [
      { ja: "{短|みじか}い{間|あいだ}でしたが、{大変|たいへん}お{世話|せわ}になりました。", vi: "Tuy thời gian ngắn nhưng tôi đã được giúp đỡ rất nhiều.", nuance_vi: "Dùng khi thời gian làm việc ở bộ phận không dài." },
    ],
    other_situations: [
      { situation_vi: "Gửi lời chào qua email trước khi chuyển đi", ja: "{本来|ほんらい}であれば{直接|ちょくせつ}ご{挨拶|あいさつ}すべきところ、メールにて{失礼|しつれい}いたします。", vi: "Đáng lẽ phải chào trực tiếp, tôi xin phép gửi lời qua email." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn bộ phận khi chuyển đi", model_ja: "{本当|ほんとう}にお{世話|せわ}になりました。", hint_vi: "Dùng お世話になりました." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{来月|らいげつ}から{大阪|おおさか}へ{異動|いどう}することになりました。", npc_vi: "Từ tháng sau tôi chuyển đến Osaka.",
        options: [
          O("そうですか。{今|いま}まで{大変|たいへん}お{世話|せわ}になりました。", "Vậy ạ. Lâu nay em được chị giúp đỡ rất nhiều.", "best", "Đón nhận tin và cảm ơn quãng thời gian đã qua.", null),
          O("へえ、{仕事|しごと}が{増|ふ}えて{困|こま}ります。", "Ồ, em bị thêm việc thì khổ.", "poor", "Chỉ nghĩ đến mình khi người khác đang chào tạm biệt.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-transfer-arrival",
    category: "boss-colleague",
    level_hint: "N3",
    title: "Lời chào khi nhận nhiệm vụ ở phòng mới",
    context: "Nguyễn chuyển từ phòng thiết kế sang phòng quản lý chất lượng và chào mọi người trong ngày đầu.",
    goal: "Giới thiệu nơi công tác cũ, bày tỏ quyết tâm và nhờ mọi người chỉ bảo.",
    characters: [
      { name: "課長", role: "Trưởng bộ phận mới" },
      { name: "グエン", role: "Người mới chuyển đến" },
      { name: "鈴木", role: "Đồng nghiệp mới" },
    ],
    politeness: "keigo",
    lines: [
      L("課長", "{今日|きょう}から{一緒|いっしょ}に{働|はたら}くグエンさんです。", "Đây là anh Nguyễn, từ hôm nay làm việc cùng chúng ta."),
      L("グエン", "{設計部|せっけいぶ}から{参|まい}りましたグエンと{申|もう}します。", "Tôi là Nguyễn, chuyển từ phòng thiết kế sang."),
      L("グエン", "{品質|ひんしつ}{管理|かんり}の{仕事|しごと}は{初|はじ}めてですが、{一日|いちにち}も{早|はや}く{覚|おぼ}えたいと{思|おも}います。", "Công việc quản lý chất lượng tôi mới làm lần đầu, nhưng muốn nắm được càng sớm càng tốt."),
      L("グエン", "ご{指導|しどう}のほど、よろしくお{願|ねが}いいたします。", "Rất mong được mọi người chỉ bảo."),
      L("鈴木", "こちらこそ。{設計|せっけい}の{経験|けいけん}があると{助|たす}かります。", "Chúng tôi cũng vậy. Có kinh nghiệm thiết kế thì đỡ cho chúng tôi lắm."),
      L("グエン", "お{役|やく}に{立|た}てるように{頑張|がんば}ります。", "Tôi sẽ cố gắng để có ích cho mọi người."),
      L("課長", "では、{席|せき}に{案内|あんない}しますね。", "Vậy để tôi dẫn anh đến chỗ ngồi."),
    ],
    vocab_notes: [
      { term: "品質管理", reading: "ひんしつかんり", meaning_vi: "quản lý chất lượng" },
      { term: "指導", reading: "しどう", meaning_vi: "chỉ đạo, hướng dẫn" },
      { term: "経験", reading: "けいけん", meaning_vi: "kinh nghiệm" },
      { term: "役に立つ", reading: "やくにたつ", meaning_vi: "có ích" },
    ],
    grammar_notes: [
      { pattern: "〜から参りました", note_vi: "参る là khiêm nhường ngữ của 来る." },
      { pattern: "〜ように頑張ります", note_vi: "Cố gắng để đạt được một trạng thái nào đó." },
    ],
    alternatives: [
      { ja: "{不慣|ふな}れな{点|てん}も{多|おお}いかと{存|ぞん}じますが、よろしくお{願|ねが}いいたします。", vi: "Chắc tôi còn nhiều điểm chưa quen, mong mọi người giúp đỡ.", nuance_vi: "Rất khiêm nhường, hợp khi chào trước đông người." },
    ],
    other_situations: [
      { situation_vi: "Hỏi người ngồi cạnh về quy tắc của phòng", ja: "この{部署|ぶしょ}のルールを{教|おし}えていただけますか。", vi: "Anh chỉ giúp tôi quy tắc của bộ phận này được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nhờ mọi người chỉ bảo khi mới đến", model_ja: "ご{指導|しどう}のほど、よろしくお{願|ねが}いいたします。", hint_vi: "Câu chốt trang trọng của lời chào." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "では、{一言|ひとこと}ご{挨拶|あいさつ}をお{願|ねが}いします。", npc_vi: "Vậy mời anh chào mọi người đôi lời.",
        options: [
          O("グエンと{申|もう}します。どうぞよろしくお{願|ねが}いいたします。", "Tôi là Nguyễn. Rất mong được giúp đỡ.", "best", "Ngắn gọn, đủ tên và lời nhờ, đúng kính ngữ.", null),
          O("グエンだよ。{適当|てきとう}によろしく。", "Nguyễn đây. Đại khái thế, mong giúp nhé.", "poor", "Quá suồng sã trong buổi chào đầu tiên.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-mentor-procedure",
    category: "boss-colleague",
    level_hint: "N4",
    title: "Chỉ người mới cách xin thanh toán đi lại",
    context: "Nhân viên mới Kobayashi chưa biết cách xin hoàn tiền tàu xe, Nguyễn hướng dẫn từng bước.",
    goal: "Giải thích thủ tục theo thứ tự và nhắc hạn nộp.",
    characters: [
      { name: "小林", role: "Nhân viên mới" },
      { name: "グエン", role: "Đàn anh" },
    ],
    politeness: "polite",
    lines: [
      L("小林", "グエンさん、{交通費|こうつうひ}はどうやって{申請|しんせい}するんですか。", "Anh Nguyễn, tiền đi lại thì xin thanh toán thế nào ạ?"),
      L("グエン", "まず、{社内|しゃない}のシステムを{開|ひら}いてください。", "Trước tiên em mở hệ thống nội bộ ra."),
      L("グエン", "{次|つぎ}に、{日|ひ}にちと{行|い}き{先|さき}と{金額|きんがく}を{入力|にゅうりょく}します。", "Tiếp theo nhập ngày, nơi đến và số tiền."),
      L("小林", "{領収書|りょうしゅうしょ}は{必要|ひつよう}ですか。", "Có cần biên lai không ạ?"),
      L("グエン", "タクシーの{場合|ばあい}は{必要|ひつよう}です。{写真|しゃしん}を{付|つ}けてください。", "Trường hợp đi taxi thì cần. Em đính kèm ảnh nhé."),
      L("グエン", "{最後|さいご}に「{申請|しんせい}」ボタンを{押|お}します。{締|し}め{切|き}りは{毎月|まいつき}{二十五日|にじゅうごにち}ですよ。", "Cuối cùng bấm nút \"Gửi đơn\". Hạn nộp là ngày 25 hằng tháng đấy."),
      L("小林", "よく{分|わ}かりました。ありがとうございます。", "Em hiểu rõ rồi. Cảm ơn anh."),
    ],
    vocab_notes: [
      { term: "交通費", reading: "こうつうひ", meaning_vi: "chi phí đi lại" },
      { term: "申請", reading: "しんせい", meaning_vi: "xin, nộp đơn" },
      { term: "領収書", reading: "りょうしゅうしょ", meaning_vi: "biên lai" },
      { term: "締め切り", reading: "しめきり", meaning_vi: "hạn chót" },
    ],
    grammar_notes: [
      { pattern: "まず〜、次に〜、最後に〜", note_vi: "Trình bày các bước theo thứ tự." },
      { pattern: "〜の場合は", note_vi: "Nêu quy định riêng cho một trường hợp." },
    ],
    alternatives: [
      { ja: "{一緒|いっしょ}にやってみましょうか。", vi: "Mình cùng làm thử nhé?", nuance_vi: "Thân thiện, hợp khi người mới còn lúng túng." },
    ],
    other_situations: [
      { situation_vi: "Người mới nộp muộn", ja: "{締|し}め{切|き}りを{過|す}ぎたら、{経理|けいり}に{相談|そうだん}してください。", vi: "Nếu quá hạn thì em hỏi bộ phận kế toán nhé." },
    ],
    drills: [
      { prompt_vi: "Chỉ bước đầu tiên của thủ tục", model_ja: "まず、システムを{開|ひら}いてください。", hint_vi: "Bắt đầu bằng まず." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{領収書|りょうしゅうしょ}は{必要|ひつよう}ですか。", npc_vi: "Có cần biên lai không ạ?",
        options: [
          O("タクシーの{場合|ばあい}は{必要|ひつよう}ですよ。", "Đi taxi thì cần nhé.", "best", "Trả lời rõ điều kiện cần biên lai.", null),
          O("そんなことも{知|し}らないんですか。", "Cái đó cũng không biết à?", "poor", "Làm người mới ngại, lần sau không dám hỏi.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-mentor-check",
    category: "boss-colleague",
    level_hint: "N3",
    title: "Kiểm tra người mới đã hiểu chưa",
    context: "Sau khi hướng dẫn cách lưu bản vẽ, Suzuki muốn chắc rằng Kobayashi đã nắm đúng.",
    goal: "Hỏi mức độ hiểu, nhờ người mới nhắc lại và chỉnh chỗ sai nhẹ nhàng.",
    characters: [
      { name: "鈴木", role: "Đàn anh" },
      { name: "小林", role: "Nhân viên mới" },
    ],
    politeness: "polite",
    lines: [
      L("鈴木", "ここまでで、{分|わ}からないところはありますか。", "Đến đây có chỗ nào chưa hiểu không?"),
      L("小林", "たぶん{大丈夫|だいじょうぶ}だと{思|おも}います。", "Em nghĩ chắc là ổn ạ."),
      L("鈴木", "では、{念|ねん}のため、{手順|てじゅん}を{説明|せつめい}してもらえますか。", "Vậy để chắc chắn, em giải thích lại các bước được không?"),
      L("小林", "{図面|ずめん}を{直|なお}したら、ファイル{名|めい}に{日付|ひづけ}を{入|い}れて{保存|ほぞん}します。", "Sửa bản vẽ xong thì thêm ngày vào tên tệp rồi lưu."),
      L("鈴木", "そうです。ただ、{古|ふる}いファイルは{消|け}さないで、{別|べつ}のフォルダに{移|うつ}してください。", "Đúng rồi. Nhưng tệp cũ đừng xóa mà chuyển sang thư mục khác nhé."),
      L("小林", "あ、{消|け}すと{思|おも}っていました。メモしておきます。", "À, em cứ tưởng là xóa. Em sẽ ghi lại."),
      L("鈴木", "{聞|き}いてよかったです。また{迷|まよ}ったら、いつでもどうぞ。", "Hỏi lại là đúng. Khi nào phân vân cứ hỏi nhé."),
    ],
    vocab_notes: [
      { term: "手順", reading: "てじゅん", meaning_vi: "trình tự các bước" },
      { term: "図面", reading: "ずめん", meaning_vi: "bản vẽ" },
      { term: "保存", reading: "ほぞん", meaning_vi: "lưu" },
      { term: "念のため", reading: "ねんのため", meaning_vi: "để cho chắc" },
    ],
    grammar_notes: [
      { pattern: "〜てもらえますか", note_vi: "Nhờ người khác làm, lịch sự vừa phải, hợp khi nói với người dưới." },
      { pattern: "〜ないで", note_vi: "Đừng làm A mà làm B." },
    ],
    alternatives: [
      { ja: "{一度|いちど}、{自分|じぶん}でやってみてもらえますか。", vi: "Em thử tự làm một lần được không?", nuance_vi: "Kiểm tra bằng thực hành thay vì giải thích." },
    ],
    other_situations: [
      { situation_vi: "Người mới muốn xin giải thích lại", ja: "すみません、もう{一度|いちど}{説明|せつめい}していただけますか。", vi: "Xin lỗi, anh giải thích lại một lần nữa được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Hỏi có chỗ nào chưa hiểu", model_ja: "ここまでで、{分|わ}からないところはありますか。", hint_vi: "Dùng ここまでで." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{手順|てじゅん}は{分|わ}かりましたか。", npc_vi: "Em nắm được các bước chưa?",
        options: [
          O("{念|ねん}のため、もう{一度|いちど}{確認|かくにん}してもいいですか。", "Để chắc chắn, em xác nhận lại một lần được không ạ?", "best", "Chủ động xác nhận giúp tránh sai sót.", null),
          O("はいはい、{分|わ}かりました。", "Vâng vâng, hiểu rồi.", "poor", "Lặp はい nghe như đối phó, dễ gây khó chịu.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-break-weekend",
    category: "casual",
    level_hint: "N4",
    title: "Tán chuyện cuối tuần giờ nghỉ",
    context: "Giờ nghỉ sáng thứ hai, Nguyễn và Mori (cùng tuổi, cùng đợt vào công ty) kể chuyện cuối tuần.",
    goal: "Hỏi và kể chuyện cuối tuần bằng cách nói thân mật.",
    characters: [
      { name: "森", role: "Đồng nghiệp cùng đợt" },
      { name: "グエン", role: "Đồng nghiệp cùng đợt" },
    ],
    politeness: "casual",
    lines: [
      L("森", "{週末|しゅうまつ}、{何|なに}してた？", "Cuối tuần cậu làm gì thế?"),
      L("グエン", "{友達|ともだち}と{鎌倉|かまくら}に{行|い}ってきたよ。", "Tớ đi Kamakura với bạn về đấy."),
      L("森", "いいなあ。{天気|てんき}はどうだった？", "Thích thế. Thời tiết sao?"),
      L("グエン", "{晴|は}れてたけど、{人|ひと}が{多|おお}すぎて{疲|つか}れちゃった。", "Trời nắng đẹp, nhưng đông quá nên mệt luôn."),
      L("森", "だよね。{俺|おれ}はずっと{家|いえ}でゲームしてた。", "Chuẩn rồi. Tớ thì ở nhà chơi game suốt."),
      L("グエン", "それもいいじゃん。ゆっくりできた？", "Thế cũng hay mà. Có được nghỉ thoải mái không?"),
      L("森", "うん、でも{寝|ね}すぎて{逆|ぎゃく}にだるい。", "Ừ, nhưng ngủ nhiều quá lại thấy uể oải."),
    ],
    vocab_notes: [
      { term: "週末", reading: "しゅうまつ", meaning_vi: "cuối tuần" },
      { term: "晴れる", reading: "はれる", meaning_vi: "trời nắng, quang đãng" },
      { term: "だるい", reading: "だるい", meaning_vi: "uể oải" },
      { term: "逆に", reading: "ぎゃくに", meaning_vi: "ngược lại, lại thành ra" },
    ],
    grammar_notes: [
      { pattern: "〜すぎて", note_vi: "Vì quá mức nên dẫn đến kết quả không mong muốn." },
      { pattern: "〜ちゃった", note_vi: "Dạng thân mật của 〜てしまった, thường kèm chút tiếc nuối." },
    ],
    alternatives: [
      { ja: "お{休|やす}みはいかがでしたか。", vi: "Kỳ nghỉ của anh/chị thế nào ạ?", nuance_vi: "Lịch sự, dùng khi hỏi người trên." },
    ],
    other_situations: [
      { situation_vi: "Rủ bạn đi cùng lần sau", ja: "{今度|こんど}は{一緒|いっしょ}に{行|い}こうよ。", vi: "Lần sau đi cùng nhau đi." },
    ],
    drills: [
      { prompt_vi: "Hỏi bạn cuối tuần làm gì", model_ja: "{週末|しゅうまつ}、{何|なに}してた？", hint_vi: "Thể thân mật, lược い trong していた." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{週末|しゅうまつ}、{何|なに}してた？", npc_vi: "Cuối tuần cậu làm gì thế?",
        options: [
          O("{映画|えいが}を{見|み}たよ。そっちは？", "Tớ xem phim. Còn cậu?", "best", "Trả lời rồi hỏi lại, câu chuyện tiếp nối tự nhiên.", null),
          O("{別|べつ}に。", "Chẳng gì cả.", "poor", "Cụt lủn, như không muốn nói chuyện.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-break-food",
    category: "casual",
    level_hint: "N5",
    title: "Nói về món ăn yêu thích",
    context: "Giờ nghỉ trưa, Nguyễn và Mori nói chuyện về món mình thích.",
    goal: "Hỏi và trả lời về món yêu thích bằng câu đơn giản, thân mật.",
    characters: [
      { name: "グエン", role: "Đồng nghiệp" },
      { name: "森", role: "Đồng nghiệp" },
    ],
    politeness: "casual",
    lines: [
      L("グエン", "{森|もり}くんは、{何|なに}の{食|た}べ{物|もの}が{好|す}き？", "Mori thích món gì?"),
      L("森", "ラーメンかな。{味噌|みそ}ラーメンが{一番|いちばん}{好|す}き。", "Chắc là ramen. Tớ thích ramen miso nhất."),
      L("森", "グエンは？", "Còn Nguyễn?"),
      L("グエン", "{私|わたし}はフォー。{母|はは}のフォーは{本当|ほんとう}においしいよ。", "Tớ thích phở. Phở mẹ tớ nấu ngon thật sự."),
      L("森", "へえ、{食|た}べてみたい！{辛|から}い？", "Ồ, muốn ăn thử quá! Có cay không?"),
      L("グエン", "{辛|から}くないよ。{今度|こんど}、ベトナム{料理|りょうり}の{店|みせ}に{行|い}かない？", "Không cay đâu. Lần tới đi quán đồ Việt không?"),
      L("森", "いいね、{行|い}こう！", "Hay đấy, đi thôi!"),
    ],
    vocab_notes: [
      { term: "食べ物", reading: "たべもの", meaning_vi: "đồ ăn" },
      { term: "一番", reading: "いちばん", meaning_vi: "nhất" },
      { term: "辛い", reading: "からい", meaning_vi: "cay" },
      { term: "料理", reading: "りょうり", meaning_vi: "món ăn, ẩm thực" },
    ],
    grammar_notes: [
      { pattern: "〜てみたい", note_vi: "Muốn thử làm việc gì." },
      { pattern: "〜ない？", note_vi: "Rủ bạn một cách thân mật." },
    ],
    alternatives: [
      { ja: "どんな{料理|りょうり}がお{好|す}きですか。", vi: "Anh/chị thích món ăn kiểu nào ạ?", nuance_vi: "Lịch sự, dùng với người chưa thân." },
    ],
    other_situations: [
      { situation_vi: "Nói món mình không ăn được", ja: "{納豆|なっとう}はちょっと{苦手|にがて}なんだ。", vi: "Natto thì tớ hơi không ăn được." },
    ],
    drills: [
      { prompt_vi: "Hỏi bạn thích món gì", model_ja: "{何|なに}の{食|た}べ{物|もの}が{好|す}き？", hint_vi: "Lược ですか khi nói với bạn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今度|こんど}、ラーメン{食|た}べに{行|い}かない？", npc_vi: "Lần tới đi ăn ramen không?",
        options: [
          O("いいね！{行|い}きたい。", "Hay đấy! Tớ muốn đi.", "best", "Nhận lời vui vẻ, tự nhiên.", null),
          O("ラーメンは{嫌|きら}い。{話|はな}しかけないで。", "Tớ ghét ramen. Đừng bắt chuyện.", "poor", "Gay gắt; nếu không thích có thể đề nghị món khác.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-health-checkup",
    category: "workplace",
    level_hint: "N4",
    title: "Hỏi lịch khám sức khỏe công ty",
    context: "Công ty ナカシマ sắp khám sức khỏe định kỳ. Nguyễn hỏi chị Takahashi ở phòng tổng vụ và báo trước cho trưởng nhóm.",
    goal: "Hỏi ngày giờ, lưu ý trước khi khám và báo trước việc vắng mặt.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "高橋", role: "Nhân viên tổng vụ" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{高橋|たかはし}さん、{健康診断|けんこうしんだん}はいつですか。", "Chị Takahashi, khi nào khám sức khỏe ạ?"),
      L("高橋", "グエンさんは{来週|らいしゅう}の{水曜日|すいようび}、{午前|ごぜん}{十時|じゅうじ}からです。", "Của em là thứ Tư tuần sau, từ 10 giờ sáng."),
      L("グエン", "{朝|あさ}ご{飯|はん}を{食|た}べてもいいですか。", "Em ăn sáng được không ạ?"),
      L("高橋", "いいえ、{食|た}べないで{来|き}てください。{水|みず}は{飲|の}んでもいいです。", "Không, em đừng ăn khi đến. Nước thì uống được."),
      L("グエン", "{分|わ}かりました。ありがとうございます。", "Em hiểu rồi. Cảm ơn chị."),
      L("グエン", "{田中|たなか}さん、{水曜日|すいようび}の{午前中|ごぜんちゅう}は{健康診断|けんこうしんだん}で{席|せき}を{外|はず}します。", "Anh Tanaka, sáng thứ Tư em đi khám sức khỏe nên sẽ không có ở chỗ ạ."),
      L("田中", "はい、{分|わ}かりました。{予定表|よていひょう}にも{入|い}れておいてください。", "Ừ, anh biết rồi. Em ghi vào lịch nữa nhé."),
    ],
    vocab_notes: [
      { term: "健康診断", reading: "けんこうしんだん", meaning_vi: "khám sức khỏe" },
      { term: "席を外す", reading: "せきをはずす", meaning_vi: "rời chỗ, tạm vắng" },
      { term: "予定表", reading: "よていひょう", meaning_vi: "bảng lịch" },
      { term: "午前中", reading: "ごぜんちゅう", meaning_vi: "trong buổi sáng" },
    ],
    grammar_notes: [
      { pattern: "〜てもいいですか", note_vi: "Hỏi xem có được phép làm gì không." },
      { pattern: "〜ないで（食べないで来る）", note_vi: "Làm việc B trong trạng thái không làm A." },
    ],
    alternatives: [
      { ja: "{健康診断|けんこうしんだん}の{日程|にってい}を{教|おし}えていただけますか。", vi: "Chị cho em biết lịch khám sức khỏe được không ạ?", nuance_vi: "Lịch sự hơn いつですか." },
    ],
    other_situations: [
      { situation_vi: "Xin đổi ngày khám", ja: "その{日|ひ}は{都合|つごう}が{悪|わる}いので、{変更|へんこう}できますか。", vi: "Hôm đó em không tiện, có đổi được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Báo sẽ vắng vì khám sức khỏe", model_ja: "{午前中|ごぜんちゅう}は{健康診断|けんこうしんだん}で{席|せき}を{外|はず}します。", hint_vi: "Dùng 席を外します." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{当日|とうじつ}は{朝|あさ}ご{飯|はん}を{食|た}べないでください。", npc_vi: "Hôm đó xin đừng ăn sáng.",
        options: [
          O("{分|わ}かりました。{水|みず}は{飲|の}んでもいいですか。", "Em hiểu rồi. Uống nước được không ạ?", "best", "Xác nhận đã hiểu và hỏi thêm điều cần biết.", null),
          O("えー、{嫌|いや}です。{食|た}べます。", "Ơ, không chịu đâu. Em cứ ăn.", "poor", "Không làm theo lưu ý có thể khiến kết quả khám bị ảnh hưởng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-halfday-leave",
    category: "workplace",
    level_hint: "N3",
    title: "Xin nghỉ nửa ngày làm thủ tục",
    context: "Nguyễn cần đến cục quản lý xuất nhập cảnh để gia hạn tư cách lưu trú nên xin nghỉ buổi chiều.",
    goal: "Xin nghỉ nửa ngày, nêu lý do và cách bàn giao việc.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "課長", role: "Trưởng bộ phận" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{課長|かちょう}、{今|いま}お{時間|じかん}よろしいでしょうか。", "Thưa trưởng bộ phận, bây giờ anh có rảnh không ạ?"),
      L("課長", "うん、どうしたの。", "Ừ, sao thế?"),
      L("グエン", "{来週|らいしゅう}の{金曜日|きんようび}、{午後|ごご}{半休|はんきゅう}をいただきたいのですが。", "Thứ Sáu tuần sau, em muốn xin nghỉ nửa ngày buổi chiều ạ."),
      L("グエン", "{在留|ざいりゅう}{資格|しかく}の{更新|こうしん}の{手続|てつづ}きに{行|い}く{必要|ひつよう}がありまして。", "Vì em cần đi làm thủ tục gia hạn tư cách lưu trú."),
      L("課長", "{分|わ}かった。その{日|ひ}の{仕事|しごと}は{大丈夫|だいじょうぶ}？", "Được rồi. Công việc hôm đó ổn chứ?"),
      L("グエン", "{午前中|ごぜんちゅう}に{終|お}わらせて、{急|いそ}ぎの{件|けん}は{鈴木|すずき}さんに{引|ひ}き{継|つ}ぎます。", "Em sẽ làm xong trong buổi sáng, việc gấp thì bàn giao cho anh Suzuki."),
      L("課長", "じゃあ、システムで{申請|しんせい}しておいて。", "Vậy em nộp đơn trên hệ thống đi."),
      L("グエン", "はい、ありがとうございます。", "Vâng, em cảm ơn ạ."),
    ],
    vocab_notes: [
      { term: "半休", reading: "はんきゅう", meaning_vi: "nghỉ nửa ngày" },
      { term: "在留資格", reading: "ざいりゅうしかく", meaning_vi: "tư cách lưu trú" },
      { term: "手続き", reading: "てつづき", meaning_vi: "thủ tục" },
      { term: "引き継ぐ", reading: "ひきつぐ", meaning_vi: "bàn giao" },
    ],
    grammar_notes: [
      { pattern: "〜をいただきたいのですが", note_vi: "Xin điều gì đó một cách khiêm nhường, bỏ lửng cho mềm." },
      { pattern: "〜ておいて", note_vi: "Bảo người khác làm sẵn trước (thân mật, người trên dùng)." },
    ],
    alternatives: [
      { ja: "{私用|しよう}のため、{午後|ごご}は{休|やす}ませていただけないでしょうか。", vi: "Vì việc riêng, buổi chiều em xin phép nghỉ được không ạ?", nuance_vi: "Dùng khi không muốn nói chi tiết lý do." },
    ],
    other_situations: [
      { situation_vi: "Nhắc lại vào hôm trước ngày nghỉ", ja: "{明日|あした}の{午後|ごご}は{半休|はんきゅう}をいただきますので、よろしくお{願|ねが}いします。", vi: "Chiều mai em nghỉ nửa ngày, mong anh lưu ý ạ." },
    ],
    drills: [
      { prompt_vi: "Xin nghỉ buổi chiều", model_ja: "{午後|ごご}{半休|はんきゅう}をいただきたいのですが。", hint_vi: "Dùng いただきたいのですが." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "その{日|ひ}の{仕事|しごと}は{大丈夫|だいじょうぶ}？", npc_vi: "Công việc hôm đó ổn chứ?",
        options: [
          O("はい、{午前中|ごぜんちゅう}に{終|お}わらせて、{残|のこ}りは{引|ひ}き{継|つ}ぎます。", "Vâng, em làm xong trong buổi sáng, phần còn lại sẽ bàn giao ạ.", "best", "Cho thấy đã lo liệu công việc trước khi nghỉ.", null),
          O("さあ、{誰|だれ}かがやると{思|おも}います。", "Chà, chắc sẽ có ai đó làm.", "poor", "Thiếu trách nhiệm; nên nói rõ cách bàn giao.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-yearend-committee",
    category: "friends",
    level_hint: "N3",
    title: "Ban tổ chức tiệc cuối năm nhắc việc",
    context: "Nguyễn và Mori cùng làm ban tổ chức tiệc cuối năm, rà lại những việc còn phải chuẩn bị.",
    goal: "Phân công, nhắc hạn và xác nhận tiến độ với bạn cùng ban.",
    characters: [
      { name: "グエン", role: "Ban tổ chức" },
      { name: "森", role: "Ban tổ chức" },
    ],
    politeness: "casual",
    lines: [
      L("グエン", "ねえ、{忘年会|ぼうねんかい}の{店|みせ}、もう{予約|よやく}した？", "Này, quán cho tiệc cuối năm cậu đặt chưa?"),
      L("森", "うん、{駅前|えきまえ}の{店|みせ}を{二十人|にじゅうにん}で{取|と}っといたよ。", "Ừ, tớ giữ chỗ quán trước ga cho 20 người rồi."),
      L("グエン", "さすが。じゃあ、あとは{会費|かいひ}とビンゴの{景品|けいひん}だね。", "Đúng là cậu. Vậy còn tiền góp và quà bingo nhỉ."),
      L("森", "{景品|けいひん}、まだ{買|か}ってないんだ。{頼|たの}んでもいい？", "Quà thì tớ chưa mua. Nhờ cậu được không?"),
      L("グエン", "いいよ。{土曜日|どようび}に{買|か}っておく。", "Được. Thứ Bảy tớ mua sẵn."),
      L("森", "{助|たす}かる。レシート、{忘|わす}れずにもらってね。", "Đỡ quá. Nhớ lấy hóa đơn đấy."),
      L("グエン", "{了解|りょうかい}。{会費|かいひ}は{金曜|きんよう}までに{集|あつ}めなきゃね。", "Rõ rồi. Tiền góp phải thu xong trước thứ Sáu nhé."),
    ],
    vocab_notes: [
      { term: "忘年会", reading: "ぼうねんかい", meaning_vi: "tiệc tất niên" },
      { term: "会費", reading: "かいひ", meaning_vi: "tiền đóng góp tham dự" },
      { term: "景品", reading: "けいひん", meaning_vi: "quà thưởng" },
      { term: "予約", reading: "よやく", meaning_vi: "đặt trước" },
    ],
    grammar_notes: [
      { pattern: "〜とく（〜ておく）", note_vi: "Dạng nói tắt thân mật: làm sẵn trước." },
      { pattern: "〜なきゃ", note_vi: "Dạng nói tắt của 〜なければならない." },
    ],
    alternatives: [
      { ja: "{忘年会|ぼうねんかい}の{準備|じゅんび}の{状況|じょうきょう}を{確認|かくにん}させてください。", vi: "Cho tôi xác nhận tình hình chuẩn bị tiệc cuối năm.", nuance_vi: "Lịch sự, dùng khi nói trong ban có người trên." },
    ],
    other_situations: [
      { situation_vi: "Nhắc mọi người đóng tiền", ja: "{会費|かいひ}は{今週中|こんしゅうちゅう}にお{願|ねが}いします！", vi: "Tiền góp nhờ mọi người nộp trong tuần này nhé!" },
    ],
    drills: [
      { prompt_vi: "Hỏi bạn đã đặt quán chưa", model_ja: "{店|みせ}はもう{予約|よやく}した？", hint_vi: "Dùng もう〜した？" },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{景品|けいひん}、{頼|たの}んでもいい？", npc_vi: "Nhờ cậu lo quà được không?",
        options: [
          O("いいよ。{予算|よさん}はいくら？", "Được. Ngân sách bao nhiêu?", "best", "Nhận việc và hỏi thông tin cần thiết.", null),
          O("やだ。{自分|じぶん}でやれば。", "Không thích. Tự làm đi.", "poor", "Đẩy việc một cách khó nghe trong khi cùng ban tổ chức.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-yearend-game",
    category: "friends",
    level_hint: "N5",
    title: "Rủ bạn chơi trò chơi nhóm",
    context: "Ở tiệc cuối năm, Mori rủ Nguyễn và Kobayashi vào đội chơi đố vui.",
    goal: "Rủ bạn tham gia, hỏi cách chơi và nhận lời.",
    characters: [
      { name: "森", role: "Bạn" },
      { name: "グエン", role: "Bạn" },
      { name: "小林", role: "Bạn" },
    ],
    politeness: "casual",
    lines: [
      L("森", "グエン、クイズ{大会|たいかい}に{出|で}ない？", "Nguyễn, tham gia thi đố không?"),
      L("グエン", "クイズ？{難|むずか}しい？", "Đố vui á? Có khó không?"),
      L("森", "ううん、{簡単|かんたん}だよ。{三人|さんにん}で{一|ひと}つのチーム。", "Không, dễ mà. Ba người một đội."),
      L("グエン", "{日本語|にほんご}の{問題|もんだい}はちょっと{心配|しんぱい}。", "Câu hỏi tiếng Nhật thì tớ hơi lo."),
      L("小林", "{大丈夫|だいじょうぶ}。{私|わたし}も{一緒|いっしょ}にやるから。", "Không sao đâu. Tớ cũng chơi cùng mà."),
      L("グエン", "じゃあ、やる！{頑張|がんば}ろう。", "Vậy tớ chơi! Cố lên nào."),
    ],
    vocab_notes: [
      { term: "大会", reading: "たいかい", meaning_vi: "cuộc thi" },
      { term: "簡単", reading: "かんたん", meaning_vi: "đơn giản" },
      { term: "心配", reading: "しんぱい", meaning_vi: "lo lắng" },
    ],
    grammar_notes: [
      { pattern: "〜ない？（出ない？）", note_vi: "Rủ rê thân mật." },
      { pattern: "〜から", note_vi: "Nêu lý do để trấn an người nghe." },
    ],
    alternatives: [
      { ja: "よかったら、{一緒|いっしょ}に{参加|さんか}しませんか。", vi: "Nếu được thì mình cùng tham gia nhé?", nuance_vi: "Lịch sự, dùng để rủ người chưa thân." },
    ],
    other_situations: [
      { situation_vi: "Xin được vào đội của bạn", ja: "{私|わたし}も{入|い}れて！", vi: "Cho tớ vào với!" },
    ],
    drills: [
      { prompt_vi: "Rủ bạn chơi cùng", model_ja: "{一緒|いっしょ}にやらない？", hint_vi: "Thể ない lên giọng ở cuối." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{一緒|いっしょ}にクイズに{出|で}ない？", npc_vi: "Cùng thi đố không?",
        options: [
          O("うん、{出|で}たい！", "Ừ, tớ muốn tham gia!", "best", "Nhận lời ngắn gọn, hào hứng.", null),
          O("つまらなそう。{嫌|いや}。", "Nhìn chán. Không.", "poor", "Chê trò chơi khiến người rủ mất hứng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
