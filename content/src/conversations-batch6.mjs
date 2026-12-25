// Lô hội thoại 6 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch6 = [
  // 1. Chào hỏi khách lần đầu
  {
    key: "cust-card-exchange",
    category: "keigo",
    level_hint: "N4",
    title: "Trao danh thiếp trong buổi gặp đầu tiên",
    context: "Nguyễn của công ty ナカシマ lần đầu đến gặp anh Kobayashi, phụ trách mua hàng của công ty khách.",
    goal: "Tự giới thiệu, trao và nhận danh thiếp đúng phép lịch sự.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "小林", role: "Phụ trách của khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "はじめまして。ナカシマの{営業部|えいぎょうぶ}のグエンと{申|もう}します。", "Rất hân hạnh được gặp anh. Tôi là Nguyễn ở phòng kinh doanh của ナカシマ."),
      L("小林", "はじめまして。{購買部|こうばいぶ}の{小林|こばやし}と{申|もう}します。", "Rất hân hạnh. Tôi là Kobayashi ở phòng mua hàng."),
      L("グエン", "{名刺|めいし}を{頂戴|ちょうだい}いたします。", "Tôi xin nhận danh thiếp của anh."),
      L("小林", "こちらこそ、よろしくお{願|ねが}いします。グエンさんは{日本|にほん}は{長|なが}いんですか。", "Tôi cũng mong được hợp tác. Anh Nguyễn ở Nhật lâu chưa?"),
      L("グエン", "{三年|さんねん}になります。まだ{勉強中|べんきょうちゅう}でございますが、{精一杯|せいいっぱい}{対応|たいおう}させていただきます。", "Được ba năm rồi ạ. Tôi vẫn đang học hỏi, nhưng sẽ hết sức phục vụ."),
      L("小林", "それは{心強|こころづよ}いですね。", "Vậy thì yên tâm quá."),
      L("グエン", "{今後|こんご}ともどうぞよろしくお{願|ねが}いいたします。", "Từ nay về sau rất mong anh giúp đỡ."),
    ],
    vocab_notes: [
      { term: "名刺", reading: "めいし", meaning_vi: "danh thiếp" },
      { term: "頂戴する", reading: "ちょうだいする", meaning_vi: "xin nhận (khiêm nhường)" },
      { term: "購買部", reading: "こうばいぶ", meaning_vi: "phòng mua hàng" },
      { term: "精一杯", reading: "せいいっぱい", meaning_vi: "hết sức mình" },
    ],
    grammar_notes: [
      { pattern: "〜と申します", note_vi: "Cách xưng tên khiêm nhường, dùng khi gặp khách lần đầu." },
      { pattern: "〜させていただきます", note_vi: "Nói việc mình sẽ làm một cách khiêm nhường." },
    ],
    alternatives: [
      { ja: "{申|もう}し{遅|おく}れました。ナカシマのグエンでございます。", vi: "Xin thất lễ chưa kịp xưng tên. Tôi là Nguyễn của ナカシマ.", nuance_vi: "Dùng khi đã nói chuyện một lúc mới giới thiệu." },
    ],
    other_situations: [
      { situation_vi: "Khi hết danh thiếp", ja: "{申|もう}し{訳|わけ}ございません。あいにく{名刺|めいし}を{切|き}らしておりまして。", vi: "Thành thật xin lỗi, không may tôi đã hết danh thiếp." },
    ],
    drills: [
      { prompt_vi: "Xưng tên và công ty với khách lần đầu", model_ja: "はじめまして。ナカシマのグエンと{申|もう}します。", hint_vi: "Công ty trước, tên sau, kết bằng と申します." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{購買部|こうばいぶ}の{小林|こばやし}と{申|もう}します。", npc_vi: "Tôi là Kobayashi ở phòng mua hàng.",
        options: [
          O("{頂戴|ちょうだい}いたします。ナカシマのグエンと{申|もう}します。よろしくお{願|ねが}いいたします。", "Tôi xin nhận. Tôi là Nguyễn của ナカシマ. Mong anh giúp đỡ.", "best", "Nhận danh thiếp lịch sự rồi xưng tên đầy đủ."),
          O("あ、どうも。グエンです。", "À, chào. Tôi là Nguyễn.", "poor", "Quá suồng sã với khách lần đầu, thiếu tên công ty."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-introduce-colleagues",
    category: "keigo",
    level_hint: "N3",
    title: "Giới thiệu người trong công ty với khách",
    context: "Nguyễn đưa trưởng phòng Yamada đến chào anh Kobayashi, khách hàng mà Nguyễn đang phụ trách.",
    goal: "Giới thiệu cấp trên của mình cho khách theo đúng cách dùng kính ngữ trong và ngoài công ty.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "山田", role: "Trưởng phòng ナカシマ" },
      { name: "小林", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{小林|こばやし}{様|さま}、ご{紹介|しょうかい}いたします。{弊社|へいしゃ}の{営業|えいぎょう}{部長|ぶちょう}の{山田|やまだ}でございます。", "Anh Kobayashi, tôi xin giới thiệu. Đây là Yamada, trưởng phòng kinh doanh của công ty chúng tôi."),
      L("山田", "{山田|やまだ}でございます。いつもグエンがお{世話|せわ}になっております。", "Tôi là Yamada. Cảm ơn anh luôn quan tâm giúp đỡ Nguyễn."),
      L("小林", "こちらこそ、いつもお{世話|せわ}になっております。", "Chính chúng tôi mới luôn được quý công ty giúp đỡ."),
      L("グエン", "こちらは、{御社|おんしゃ}をご{担当|たんとう}させていただく{佐藤|さとう}でございます。", "Còn đây là Sato, người sẽ được phụ trách quý công ty."),
      L("小林", "{佐藤|さとう}さんですね。よろしくお{願|ねが}いします。", "Anh Sato nhỉ. Rất mong được giúp đỡ."),
      L("山田", "{何|なに}かございましたら、いつでもお{申|もう}し{付|つ}けください。", "Nếu có việc gì, xin cứ sai bảo chúng tôi bất cứ lúc nào."),
    ],
    vocab_notes: [
      { term: "弊社", reading: "へいしゃ", meaning_vi: "công ty chúng tôi (khiêm nhường)" },
      { term: "御社", reading: "おんしゃ", meaning_vi: "quý công ty (khi nói)" },
      { term: "担当", reading: "たんとう", meaning_vi: "phụ trách" },
      { term: "お申し付けください", reading: "おもうしつけください", meaning_vi: "xin cứ yêu cầu, sai bảo" },
    ],
    grammar_notes: [
      { pattern: "Người cùng công ty: không thêm さん／役職 sau tên", note_vi: "Trước khách, gọi cấp trên là 部長の山田, không nói 山田部長さん." },
      { pattern: "ご〜させていただく", note_vi: "Khiêm nhường khi nói mình làm gì cho đối phương." },
    ],
    alternatives: [
      { ja: "{本日|ほんじつ}は{上司|じょうし}の{山田|やまだ}を{連|つ}れてまいりました。", vi: "Hôm nay tôi dẫn theo cấp trên là Yamada.", nuance_vi: "Dùng khi muốn báo trước lý do có người đi cùng." },
    ],
    other_situations: [
      { situation_vi: "Giới thiệu khách cho cấp trên của mình", ja: "{部長|ぶちょう}、こちらが{東京|とうきょう}{商事|しょうじ}の{小林|こばやし}{様|さま}でいらっしゃいます。", vi: "Trưởng phòng, đây là anh Kobayashi của Tokyo Shoji." },
    ],
    drills: [
      { prompt_vi: "Giới thiệu trưởng phòng của mình với khách", model_ja: "{弊社|へいしゃ}の{部長|ぶちょう}の{山田|やまだ}でございます。", hint_vi: "Chức danh trước tên, không thêm さん." },
      { prompt_vi: "Cảm ơn khách đã giúp đỡ nhân viên", model_ja: "いつもグエンがお{世話|せわ}になっております。", hint_vi: "Gọi tên nhân viên công ty mình không kèm さん." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "そちらの{方|かた}はどなたですか。", npc_vi: "Vị kia là ai vậy?",
        options: [
          O("{弊社|へいしゃ}の{部長|ぶちょう}の{山田|やまだ}でございます。", "Đây là Yamada, trưởng phòng của công ty chúng tôi.", "best", "Gọi cấp trên không kèm kính xưng khi nói với khách."),
          O("うちの{山田|やまだ}{部長|ぶちょう}さんです。", "Đây là ngài trưởng phòng Yamada nhà tôi.", "poor", "Tôn kính người cùng công ty trước mặt khách là sai cách dùng kính ngữ."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 2. Mở đầu cuộc thương lượng
  {
    key: "cust-propose-partnership",
    category: "keigo",
    level_hint: "N2",
    title: "Đề xuất hợp tác một cách khiêm tốn",
    context: "Trong buổi họp, Nguyễn đưa ra đề xuất hợp tác bảo trì thiết bị với công ty của bà Takahashi.",
    goal: "Mở lời đề xuất khiêm tốn, xin khách dành thời gian và không gây áp lực.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "高橋", role: "Trưởng bộ phận của khách" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{本日|ほんじつ}は{貴重|きちょう}なお{時間|じかん}をいただき、{誠|まこと}にありがとうございます。", "Chân thành cảm ơn bà đã dành thời gian quý báu hôm nay."),
      L("高橋", "いえいえ。どのようなお{話|はなし}でしょうか。", "Không có gì. Anh muốn trao đổi chuyện gì?"),
      L("グエン", "{僭越|せんえつ}ながら、{設備|せつび}の{保守|ほしゅ}につきまして、ご{提案|ていあん}させていただければと{存|ぞん}じます。", "Xin mạn phép, tôi mong được đề xuất về việc bảo trì thiết bị."),
      L("高橋", "{保守|ほしゅ}ですか。{現在|げんざい}は{社内|しゃない}で{対応|たいおう}していますが。", "Bảo trì à. Hiện chúng tôi đang tự làm trong công ty."),
      L("グエン", "さようでございますか。{繁忙期|はんぼうき}だけでも、{少|すこ}しでもお{力|ちから}になれればと{考|かんが}えております。", "Vậy ạ. Dù chỉ vào mùa cao điểm, chúng tôi mong có thể giúp được phần nào."),
      L("高橋", "なるほど。それなら{一度|いちど}{資料|しりょう}を{拝見|はいけん}します。", "Ra vậy. Nếu thế tôi sẽ xem tài liệu một lần."),
      L("グエン", "ありがとうございます。さっそくご{覧|らん}いただけますと{幸|さいわ}いです。", "Cảm ơn bà. Mong bà xem qua ngay ạ."),
    ],
    vocab_notes: [
      { term: "僭越ながら", reading: "せんえつながら", meaning_vi: "xin mạn phép" },
      { term: "保守", reading: "ほしゅ", meaning_vi: "bảo trì" },
      { term: "繁忙期", reading: "はんぼうき", meaning_vi: "mùa cao điểm" },
      { term: "拝見する", reading: "はいけんする", meaning_vi: "xem (khiêm nhường)" },
    ],
    grammar_notes: [
      { pattern: "〜させていただければと存じます", note_vi: "Đề xuất rất khiêm tốn, để đối phương có quyền quyết định." },
      { pattern: "〜につきまして", note_vi: "Dạng trang trọng của について." },
    ],
    alternatives: [
      { ja: "もしよろしければ、{弊社|へいしゃ}の{取|と}り{組|く}みをご{紹介|しょうかい}させていただけないでしょうか。", vi: "Nếu được, xin cho phép tôi giới thiệu hoạt động của công ty chúng tôi.", nuance_vi: "Mềm hơn, hợp khi chưa rõ khách có quan tâm không." },
    ],
    other_situations: [
      { situation_vi: "Khi khách chưa muốn quyết định ngay", ja: "もちろん、ご{検討|けんとう}のうえで{結構|けっこう}でございます。", vi: "Tất nhiên, bà cứ cân nhắc kỹ rồi trả lời cũng được." },
    ],
    drills: [
      { prompt_vi: "Mở lời đề xuất khiêm tốn", model_ja: "ご{提案|ていあん}させていただければと{存|ぞん}じます。", hint_vi: "Dùng ご提案 + させていただければ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{現在|げんざい}は{社内|しゃない}で{対応|たいおう}していますが。", npc_vi: "Hiện chúng tôi đang tự làm trong công ty.",
        options: [
          O("さようでございますか。お{困|こま}りの{際|さい}にお{役|やく}に{立|た}てれば{幸|さいわ}いです。", "Vậy ạ. Nếu lúc nào gặp khó khăn mà chúng tôi giúp được thì rất mừng.", "best", "Tôn trọng cách làm hiện tại và vẫn để ngỏ cơ hội."),
          O("{社内|しゃない}だと{効率|こうりつ}が{悪|わる}いですよ。", "Tự làm thì kém hiệu quả lắm đấy.", "poor", "Chê cách làm của khách, dễ làm cuộc nói chuyện căng thẳng."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-ask-needs",
    category: "keigo",
    level_hint: "N3",
    title: "Hỏi nhu cầu trước khi đề xuất",
    context: "Nguyễn đến công ty khách để tìm hiểu vấn đề trong khâu quản lý bản vẽ trước khi đề xuất giải pháp.",
    goal: "Hỏi nhu cầu và khó khăn của khách một cách lịch sự, tóm tắt lại để xác nhận.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "伊藤", role: "Phụ trách kỹ thuật của khách" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "ご{提案|ていあん}の{前|まえ}に、いくつかお{伺|うかが}いしてもよろしいでしょうか。", "Trước khi đề xuất, cho tôi hỏi anh vài điều được không ạ?"),
      L("伊藤", "ええ、どうぞ。", "Vâng, anh cứ hỏi."),
      L("グエン", "{現在|げんざい}、{図面|ずめん}の{管理|かんり}でお{困|こま}りのことはございますか。", "Hiện quý công ty có gặp khó khăn gì trong việc quản lý bản vẽ không ạ?"),
      L("伊藤", "そうですね。{古|ふる}い{版|はん}を{使|つか}ってしまうことが、ときどきありまして。", "Để xem. Thỉnh thoảng có trường hợp dùng nhầm bản cũ."),
      L("グエン", "{版|はん}の{取|と}り{違|ちが}いですね。{月|つき}に{何件|なんけん}ほどでしょうか。", "Nhầm phiên bản nhỉ. Một tháng khoảng bao nhiêu vụ ạ?"),
      L("伊藤", "{二|に}、{三件|さんけん}ですが、{手直|てなお}しに{時間|じかん}がかかります。", "Hai ba vụ thôi, nhưng sửa lại rất tốn thời gian."),
      L("グエン", "{承知|しょうち}いたしました。その{点|てん}を{踏|ふ}まえて、{改|あらた}めてご{提案|ていあん}いたします。", "Tôi đã hiểu. Trên cơ sở đó, tôi sẽ đề xuất với anh sau."),
    ],
    vocab_notes: [
      { term: "図面", reading: "ずめん", meaning_vi: "bản vẽ" },
      { term: "版", reading: "はん", meaning_vi: "phiên bản" },
      { term: "手直し", reading: "てなおし", meaning_vi: "sửa lại, làm lại" },
      { term: "踏まえる", reading: "ふまえる", meaning_vi: "dựa trên, căn cứ vào" },
    ],
    grammar_notes: [
      { pattern: "お伺いしてもよろしいでしょうか", note_vi: "Xin phép hỏi khách một cách lịch sự." },
      { pattern: "〜を踏まえて", note_vi: "Lấy điều vừa nghe làm cơ sở cho bước tiếp theo." },
    ],
    alternatives: [
      { ja: "{差|さ}し{支|つか}えない{範囲|はんい}で、{現状|げんじょう}をお{聞|き}かせいただけますか。", vi: "Trong phạm vi anh thấy được, anh cho tôi biết tình hình hiện tại nhé.", nuance_vi: "Tế nhị, dùng khi thông tin có thể nhạy cảm." },
    ],
    other_situations: [
      { situation_vi: "Hỏi về ngân sách", ja: "ご{予算|よさん}の{目安|めやす}はございますでしょうか。", vi: "Quý công ty có mức ngân sách dự kiến không ạ?" },
    ],
    drills: [
      { prompt_vi: "Xin phép hỏi trước khi đề xuất", model_ja: "いくつかお{伺|うかが}いしてもよろしいでしょうか。", hint_vi: "Dùng 伺う thay cho 聞く." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{古|ふる}い{版|はん}を{使|つか}ってしまうことがありまして。", npc_vi: "Có khi chúng tôi dùng nhầm bản cũ.",
        options: [
          O("さようでございますか。どのような{場面|ばめん}で{起|お}こることが{多|おお}いでしょうか。", "Vậy ạ. Việc đó thường xảy ra trong tình huống nào ạ?", "best", "Đồng cảm và hỏi sâu thêm trước khi đề xuất."),
          O("それなら、この{製品|せいひん}を{買|か}えば{大丈夫|だいじょうぶ}です。", "Vậy thì mua sản phẩm này là ổn.", "poor", "Chào hàng ngay khi chưa hiểu rõ vấn đề."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 3. Giải thích báo giá
  {
    key: "cust-explain-quote",
    category: "keigo",
    level_hint: "N3",
    title: "Giải thích các hạng mục trong báo giá",
    context: "Nguyễn gửi báo giá cho anh Kobayashi và giải thích từng hạng mục tại buổi họp.",
    goal: "Trình bày rõ từng hạng mục, chi phí đã gồm và chưa gồm.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "小林", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "こちらがお{見積書|みつもりしょ}でございます。{順|じゅん}にご{説明|せつめい}いたします。", "Đây là bản báo giá. Tôi xin giải thích lần lượt."),
      L("グエン", "{一|ひと}つ{目|め}は{部品代|ぶひんだい}、{二|ふた}つ{目|め}は{組|く}み{立|た}ての{作業費|さぎょうひ}でございます。", "Mục một là tiền linh kiện, mục hai là phí lắp ráp."),
      L("小林", "この「{諸経費|しょけいひ}」というのは{何|なん}ですか。", "Mục \"chi phí khác\" này là gì vậy?"),
      L("グエン", "{運送|うんそう}や{梱包|こんぽう}にかかる{費用|ひよう}でございます。", "Là chi phí vận chuyển và đóng gói ạ."),
      L("小林", "{取|と}り{付|つ}けの{費用|ひよう}は{入|はい}っていますか。", "Phí lắp đặt đã bao gồm chưa?"),
      L("グエン", "いいえ、{含|ふく}まれておりません。ご{希望|きぼう}でしたら、{別途|べっと}お{見積|みつも}りいたします。", "Chưa ạ. Nếu anh muốn, chúng tôi sẽ báo giá riêng."),
      L("小林", "わかりました。{社内|しゃない}で{確認|かくにん}します。", "Tôi hiểu rồi. Tôi sẽ xác nhận trong công ty."),
    ],
    vocab_notes: [
      { term: "見積書", reading: "みつもりしょ", meaning_vi: "bản báo giá" },
      { term: "諸経費", reading: "しょけいひ", meaning_vi: "các chi phí khác" },
      { term: "梱包", reading: "こんぽう", meaning_vi: "đóng gói" },
      { term: "別途", reading: "べっと", meaning_vi: "riêng, tính thêm" },
    ],
    grammar_notes: [
      { pattern: "〜でございます", note_vi: "Dạng rất lịch sự của です." },
      { pattern: "〜ておりません", note_vi: "Phủ định lịch sự của trạng thái, dùng khi nói với khách." },
    ],
    alternatives: [
      { ja: "{内訳|うちわけ}につきまして、ご{不明|ふめい}な{点|てん}はございませんか。", vi: "Về chi tiết các khoản, anh có chỗ nào chưa rõ không ạ?", nuance_vi: "Chủ động mời khách hỏi sau khi giải thích." },
    ],
    other_situations: [
      { situation_vi: "Nêu thời hạn hiệu lực của báo giá", ja: "こちらのお{見積|みつも}りの{有効期限|ゆうこうきげん}は{三十日間|さんじゅうにちかん}でございます。", vi: "Báo giá này có hiệu lực trong 30 ngày." },
    ],
    drills: [
      { prompt_vi: "Mở đầu phần giải thích báo giá", model_ja: "お{見積書|みつもりしょ}の{内容|ないよう}をご{説明|せつめい}いたします。", hint_vi: "Dùng ご説明いたします." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{取|と}り{付|つ}けの{費用|ひよう}は{入|はい}っていますか。", npc_vi: "Phí lắp đặt đã bao gồm chưa?",
        options: [
          O("いいえ、{含|ふく}まれておりません。{別途|べっと}お{見積|みつも}りいたします。", "Chưa ạ. Chúng tôi sẽ báo giá riêng.", "best", "Trả lời chính xác và nêu bước tiếp theo."),
          O("たぶん{入|はい}っていると{思|おも}います。", "Chắc là có đấy.", "poor", "Đoán mò về tiền bạc dễ gây tranh chấp sau này."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-explain-price-increase",
    category: "keigo",
    level_hint: "N2",
    title: "Trả lời vì sao giá tăng",
    context: "Bà Takahashi hỏi vì sao báo giá lần này cao hơn lần trước.",
    goal: "Giải thích lý do tăng giá dựa trên sự thật và thể hiện sự thông cảm.",
    characters: [
      { name: "高橋", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên ナカシマ" },
    ],
    politeness: "keigo",
    lines: [
      L("高橋", "{前回|ぜんかい}より{高|たか}くなっていますが、どうしてですか。", "Giá cao hơn lần trước, vì sao vậy?"),
      L("グエン", "ご{指摘|してき}の{通|とお}り、{約|やく}{八|はち}パーセントの{値上|ねあ}げとなっております。", "Đúng như bà chỉ ra, giá đã tăng khoảng 8 phần trăm."),
      L("グエン", "{主|おも}な{理由|りゆう}は、{材料費|ざいりょうひ}と{輸送費|ゆそうひ}の{上昇|じょうしょう}でございます。", "Lý do chính là chi phí nguyên liệu và vận chuyển tăng."),
      L("高橋", "それは{分|わ}かりますが、{急|きゅう}ですね。", "Cái đó tôi hiểu, nhưng đột ngột quá."),
      L("グエン", "ご{連絡|れんらく}が{遅|おそ}くなりましたことは、{誠|まこと}に{申|もう}し{訳|わけ}ございません。", "Chúng tôi thành thật xin lỗi vì đã thông báo chậm."),
      L("グエン", "{内訳|うちわけ}をまとめた{資料|しりょう}をお{持|も}ちしましたので、ご{覧|らん}いただけますでしょうか。", "Tôi đã mang theo tài liệu tổng hợp chi tiết, mời bà xem ạ."),
      L("高橋", "{分|わ}かりました。{内容|ないよう}を{見|み}て{検討|けんとう}します。", "Được. Tôi sẽ xem nội dung rồi cân nhắc."),
    ],
    vocab_notes: [
      { term: "値上げ", reading: "ねあげ", meaning_vi: "tăng giá" },
      { term: "材料費", reading: "ざいりょうひ", meaning_vi: "chi phí nguyên liệu" },
      { term: "上昇", reading: "じょうしょう", meaning_vi: "tăng lên" },
      { term: "内訳", reading: "うちわけ", meaning_vi: "chi tiết các khoản" },
    ],
    grammar_notes: [
      { pattern: "ご指摘の通り", note_vi: "Công nhận điều khách nói trước khi giải thích." },
      { pattern: "〜となっております", note_vi: "Trình bày tình trạng một cách khách quan, lịch sự." },
    ],
    alternatives: [
      { ja: "{諸般|しょはん}の{事情|じじょう}により、{価格|かかく}を{改定|かいてい}させていただくことになりました。", vi: "Do nhiều hoàn cảnh, chúng tôi buộc phải điều chỉnh giá.", nuance_vi: "Văn thông báo trang trọng; khi khách hỏi trực tiếp nên nêu thêm lý do cụ thể." },
    ],
    other_situations: [
      { situation_vi: "Đề xuất cách giảm chi phí", ja: "{仕様|しよう}を{一部|いちぶ}{見直|みなお}せば、{費用|ひよう}を{抑|おさ}えられる{可能性|かのうせい}がございます。", vi: "Nếu xem lại một phần quy cách, có khả năng giảm được chi phí." },
    ],
    drills: [
      { prompt_vi: "Nêu lý do chính khiến giá tăng", model_ja: "{主|おも}な{理由|りゆう}は、{材料費|ざいりょうひ}の{上昇|じょうしょう}でございます。", hint_vi: "主な理由は…でございます." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どうして{高|たか}くなったんですか。", npc_vi: "Vì sao giá lại cao lên?",
        options: [
          O("{材料費|ざいりょうひ}の{上昇|じょうしょう}が{主|おも}な{理由|りゆう}でございます。{内訳|うちわけ}をご{説明|せつめい}いたします。", "Lý do chính là chi phí nguyên liệu tăng. Tôi xin giải thích chi tiết.", "best", "Nêu lý do cụ thể và sẵn sàng đưa số liệu."),
          O("どこの{会社|かいしゃ}も{上|あ}げていますから。", "Công ty nào chẳng tăng.", "poor", "Đổ cho thị trường, không giải thích gì cho khách."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 4. Trả lời về thời hạn giao hàng
  {
    key: "cust-delivery-delay",
    category: "keigo",
    level_hint: "N3",
    title: "Báo thời hạn giao hàng và xin thông cảm khi chậm",
    context: "Anh Ito gọi điện hỏi bao giờ nhận được hàng. Lịch đã chậm hơn dự kiến ban đầu.",
    goal: "Báo ngày giao mới rõ ràng, xin lỗi và nêu biện pháp.",
    characters: [
      { name: "伊藤", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên ナカシマ" },
    ],
    politeness: "keigo",
    lines: [
      L("伊藤", "ご{注文|ちゅうもん}した{部品|ぶひん}の{納期|のうき}はいつになりますか。", "Bao giờ thì giao được linh kiện tôi đã đặt?"),
      L("グエン", "お{調|しら}べいたしますので、{少々|しょうしょう}お{待|ま}ちください。", "Để tôi kiểm tra, xin anh đợi một chút."),
      L("グエン", "お{待|ま}たせいたしました。{誠|まこと}に{申|もう}し{訳|わけ}ございませんが、{三日|みっか}ほど{遅|おく}れる{見込|みこ}みでございます。", "Xin lỗi đã để anh đợi. Thành thật xin lỗi, dự kiến sẽ chậm khoảng ba ngày."),
      L("伊藤", "{三日|みっか}ですか。こちらの{予定|よてい}にも{影響|えいきょう}が{出|で}ます。", "Ba ngày à. Lịch bên tôi cũng bị ảnh hưởng đấy."),
      L("グエン", "ご{迷惑|めいわく}をおかけいたします。{先|さき}にできた{分|ぶん}だけでも、{予定|よてい}{通|どお}りお{届|とど}けいたします。", "Xin lỗi đã gây phiền. Phần làm xong trước chúng tôi sẽ giao đúng hẹn."),
      L("伊藤", "それは{助|たす}かります。{残|のこ}りは{必|かなら}ず{金曜日|きんようび}にお{願|ねが}いします。", "Vậy thì đỡ. Phần còn lại nhất định phải có vào thứ sáu nhé."),
      L("グエン", "かしこまりました。{何卒|なにとぞ}ご{理解|りかい}のほど、よろしくお{願|ねが}いいたします。", "Vâng ạ. Mong anh thông cảm cho."),
    ],
    vocab_notes: [
      { term: "納期", reading: "のうき", meaning_vi: "thời hạn giao hàng" },
      { term: "見込み", reading: "みこみ", meaning_vi: "dự kiến" },
      { term: "影響", reading: "えいきょう", meaning_vi: "ảnh hưởng" },
      { term: "何卒", reading: "なにとぞ", meaning_vi: "xin vui lòng (rất trang trọng)" },
    ],
    grammar_notes: [
      { pattern: "〜見込みでございます", note_vi: "Báo dự kiến, chưa phải cam kết tuyệt đối." },
      { pattern: "ご〜のほど", note_vi: "Làm mềm lời đề nghị trong văn trang trọng." },
    ],
    alternatives: [
      { ja: "{納品|のうひん}が{遅|おく}れますこと、{深|ふか}くお{詫|わ}び{申|もう}し{上|あ}げます。", vi: "Chúng tôi thành thật xin lỗi về việc giao hàng chậm.", nuance_vi: "Rất trang trọng, hợp với thư hoặc sự cố lớn." },
    ],
    other_situations: [
      { situation_vi: "Báo rằng giao được sớm hơn", ja: "ご{予定|よてい}より{二日|ふつか}{早|はや}くお{届|とど}けできる{見込|みこ}みでございます。", vi: "Dự kiến có thể giao sớm hơn kế hoạch hai ngày." },
    ],
    drills: [
      { prompt_vi: "Báo chậm ba ngày và xin lỗi", model_ja: "{申|もう}し{訳|わけ}ございませんが、{三日|みっか}ほど{遅|おく}れる{見込|みこ}みでございます。", hint_vi: "Xin lỗi trước, rồi nêu số ngày." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{三日|みっか}も{遅|おく}れると{困|こま}ります。", npc_vi: "Chậm những ba ngày thì chúng tôi khó xử.",
        options: [
          O("ご{迷惑|めいわく}をおかけして{申|もう}し{訳|わけ}ございません。{一部|いちぶ}{先行|せんこう}での{納品|のうひん}を{調整|ちょうせい}いたします。", "Thành thật xin lỗi đã gây phiền. Tôi sẽ sắp xếp giao trước một phần.", "best", "Xin lỗi và đưa ngay biện pháp giảm thiệt hại."),
          O("{工場|こうじょう}のせいなので、しかたがないです。", "Do nhà máy nên đành chịu thôi.", "poor", "Đổ lỗi nội bộ và không đưa giải pháp nào."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-delivery-date-ask",
    category: "keigo",
    level_hint: "N4",
    title: "Hỏi khách ngày có thể nhận hàng",
    context: "Hàng đã chuẩn bị xong, Nguyễn gọi cho anh Kobayashi để hẹn ngày giao.",
    goal: "Hỏi ngày và giờ khách tiện nhận hàng, rồi xác nhận lại.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "小林", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "いつもお{世話|せわ}になっております。ご{注文|ちゅうもん}の{商品|しょうひん}の{準備|じゅんび}ができました。", "Cảm ơn anh luôn ủng hộ. Hàng anh đặt đã chuẩn bị xong."),
      L("小林", "ありがとうございます。", "Cảm ơn anh."),
      L("グエン", "お{受|う}け{取|と}りは、{何日|なんにち}がご{都合|つごう}よろしいでしょうか。", "Ngày nào anh tiện nhận hàng ạ?"),
      L("小林", "{来週|らいしゅう}の{火曜日|かようび}はどうですか。", "Thứ ba tuần sau được không?"),
      L("グエン", "{火曜日|かようび}でございますね。お{時間|じかん}は{午前|ごぜん}と{午後|ごご}のどちらがよろしいですか。", "Thứ ba ạ. Anh muốn buổi sáng hay buổi chiều?"),
      L("小林", "{午後|ごご}{二時|にじ}ごろでお{願|ねが}いします。", "Khoảng 2 giờ chiều nhé."),
      L("グエン", "{承知|しょうち}いたしました。{火曜日|かようび}の{午後|ごご}{二時|にじ}にお{届|とど}けいたします。", "Vâng ạ. Chúng tôi sẽ giao lúc 2 giờ chiều thứ ba."),
    ],
    vocab_notes: [
      { term: "商品", reading: "しょうひん", meaning_vi: "hàng hóa, sản phẩm" },
      { term: "受け取り", reading: "うけとり", meaning_vi: "việc nhận hàng" },
      { term: "都合", reading: "つごう", meaning_vi: "sự thuận tiện về thời gian" },
      { term: "届ける", reading: "とどける", meaning_vi: "giao đến" },
    ],
    grammar_notes: [
      { pattern: "ご都合よろしいでしょうか", note_vi: "Hỏi khách thời điểm thuận tiện một cách lịch sự." },
      { pattern: "お〜いたします", note_vi: "Khiêm nhường ngữ cho hành động của mình hướng đến khách." },
    ],
    alternatives: [
      { ja: "ご{希望|きぼう}の{納品日|のうひんび}をお{聞|き}かせいただけますか。", vi: "Anh cho tôi biết ngày giao hàng mong muốn được không ạ?", nuance_vi: "Hỏi thẳng ngày mong muốn, hợp trong công việc." },
    ],
    other_situations: [
      { situation_vi: "Khi ngày khách chọn không giao được", ja: "あいにくその{日|ひ}は{難|むずか}しいのですが、{翌日|よくじつ}はいかがでしょうか。", vi: "Tiếc là ngày đó khó, hôm sau thì sao ạ?" },
    ],
    drills: [
      { prompt_vi: "Hỏi ngày khách tiện nhận", model_ja: "{何日|なんにち}がご{都合|つごう}よろしいでしょうか。", hint_vi: "Dùng ご都合." },
      { prompt_vi: "Nhắc lại lịch giao để xác nhận", model_ja: "{火曜日|かようび}の{午後|ごご}にお{届|とど}けいたします。", hint_vi: "Ngày, buổi, rồi お届けいたします." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{火曜日|かようび}はどうですか。", npc_vi: "Thứ ba được không?",
        options: [
          O("はい、{火曜日|かようび}で{承知|しょうち}いたしました。お{時間|じかん}のご{希望|きぼう}はございますか。", "Vâng, thứ ba ạ. Anh có muốn giờ nào không?", "best", "Xác nhận ngày và hỏi tiếp giờ giao."),
          O("いいよ。", "Ừ, được.", "poor", "Cách nói thân mật, không dùng được với khách."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 5. Xử lý khiếu nại
  {
    key: "cust-complaint-listen",
    category: "keigo",
    level_hint: "N3",
    title: "Lắng nghe và xin lỗi khi khách phàn nàn",
    context: "Anh Ito gọi điện báo linh kiện vừa giao bị trầy xước.",
    goal: "Xin lỗi, hỏi rõ tình trạng và hẹn thời điểm phản hồi.",
    characters: [
      { name: "伊藤", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên ナカシマ" },
    ],
    politeness: "keigo",
    lines: [
      L("伊藤", "{昨日|きのう}{届|とど}いた{部品|ぶひん}に{傷|きず}があったんですが。", "Linh kiện nhận hôm qua có vết xước."),
      L("グエン", "それは{大変|たいへん}{申|もう}し{訳|わけ}ございません。ご{迷惑|めいわく}をおかけいたしました。", "Chúng tôi vô cùng xin lỗi vì đã gây phiền cho anh."),
      L("グエン", "{恐|おそ}れ{入|い}りますが、{傷|きず}の{状態|じょうたい}を{詳|くわ}しくお{聞|き}かせいただけますか。", "Xin phiền anh cho biết chi tiết tình trạng vết xước."),
      L("伊藤", "{十個|じゅっこ}のうち、{二個|にこ}の{表面|ひょうめん}に{線|せん}のような{傷|きず}があります。", "Trong 10 cái có 2 cái bị vết như đường kẻ trên bề mặt."),
      L("グエン", "{二個|にこ}でございますね。お{写真|しゃしん}をお{送|おく}りいただくことは{可能|かのう}でしょうか。", "Hai cái ạ. Anh có thể gửi ảnh cho chúng tôi không?"),
      L("伊藤", "ええ、このあと{送|おく}ります。", "Được, lát nữa tôi gửi."),
      L("グエン", "ありがとうございます。{本日中|ほんじつちゅう}に{原因|げんいん}を{確認|かくにん}し、ご{連絡|れんらく}いたします。", "Cảm ơn anh. Trong hôm nay tôi sẽ kiểm tra nguyên nhân và liên lạc lại."),
    ],
    vocab_notes: [
      { term: "傷", reading: "きず", meaning_vi: "vết xước, vết thương" },
      { term: "状態", reading: "じょうたい", meaning_vi: "tình trạng" },
      { term: "表面", reading: "ひょうめん", meaning_vi: "bề mặt" },
      { term: "原因", reading: "げんいん", meaning_vi: "nguyên nhân" },
    ],
    grammar_notes: [
      { pattern: "恐れ入りますが", note_vi: "Câu đệm lịch sự trước khi nhờ khách việc gì." },
      { pattern: "お〜いただくことは可能でしょうか", note_vi: "Hỏi khả năng nhờ khách làm một việc, rất mềm mỏng." },
    ],
    alternatives: [
      { ja: "ご{不便|ふべん}をおかけし、{心|こころ}よりお{詫|わ}び{申|もう}し{上|あ}げます。", vi: "Chúng tôi chân thành xin lỗi vì sự bất tiện.", nuance_vi: "Trang trọng, hợp khi viết thư hoặc sự cố nghiêm trọng." },
    ],
    other_situations: [
      { situation_vi: "Khi cần thêm thời gian điều tra", ja: "{調査|ちょうさ}にもう{少|すこ}しお{時間|じかん}をいただけますでしょうか。", vi: "Xin cho chúng tôi thêm chút thời gian để điều tra." },
    ],
    drills: [
      { prompt_vi: "Xin lỗi ngay khi nhận khiếu nại", model_ja: "ご{迷惑|めいわく}をおかけして、{申|もう}し{訳|わけ}ございません。", hint_vi: "Xin lỗi về sự phiền toái trước khi hỏi chi tiết." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{届|とど}いた{部品|ぶひん}に{傷|きず}がありました。", npc_vi: "Linh kiện nhận được có vết xước.",
        options: [
          O("{申|もう}し{訳|わけ}ございません。{状況|じょうきょう}を{詳|くわ}しくお{聞|き}かせいただけますか。", "Thành thật xin lỗi. Anh cho tôi biết rõ tình hình được không ạ?", "best", "Xin lỗi trước, rồi nắm thông tin."),
          O("{出荷|しゅっか}のときは{問題|もんだい}なかったはずですが。", "Lúc xuất hàng chắc là không có vấn đề gì.", "poor", "Phủ nhận ngay khiến khách bức xúc hơn."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-complaint-replace",
    category: "keigo",
    level_hint: "N2",
    title: "Đưa phương án đổi trả cho khách",
    context: "Sau khi kiểm tra, công ty ナカシマ xác định lỗi phát sinh khi đóng gói. Nguyễn gọi lại cho anh Ito.",
    goal: "Báo nguyên nhân, đề xuất đổi hàng và biện pháp phòng tái diễn.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "伊藤", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{調査|ちょうさ}いたしましたところ、{梱包|こんぽう}の{不備|ふび}が{原因|げんいん}と{判明|はんめい}いたしました。", "Sau khi điều tra, chúng tôi xác định nguyên nhân là đóng gói sơ suất."),
      L("伊藤", "そうでしたか。{代|か}わりの{品|しな}はもらえますか。", "Ra vậy. Tôi có được gửi hàng thay thế không?"),
      L("グエン", "はい。{良品|りょうひん}と{交換|こうかん}させていただきたいと{存|ぞん}じます。", "Vâng. Chúng tôi xin được đổi bằng hàng đạt chất lượng."),
      L("グエン", "{明後日|あさって}にお{届|とど}けし、その{際|さい}に{不良品|ふりょうひん}を{引|ひ}き{取|と}らせていただきます。", "Ngày kia chúng tôi giao đến, đồng thời xin thu hồi hàng lỗi."),
      L("伊藤", "{送料|そうりょう}はどうなりますか。", "Phí vận chuyển thì sao?"),
      L("グエン", "もちろん、{弊社|へいしゃ}で{負担|ふたん}いたします。", "Tất nhiên công ty chúng tôi chịu ạ."),
      L("伊藤", "{分|わ}かりました。{今後|こんご}は{気|き}をつけてください。", "Được rồi. Lần sau chú ý nhé."),
      L("グエン", "はい。{梱包|こんぽう}の{手順|てじゅん}を{見直|みなお}し、{再発防止|さいはつぼうし}に{努|つと}めてまいります。", "Vâng. Chúng tôi sẽ xem lại quy trình đóng gói và cố gắng không để tái diễn."),
    ],
    vocab_notes: [
      { term: "不備", reading: "ふび", meaning_vi: "sơ suất, thiếu sót" },
      { term: "良品", reading: "りょうひん", meaning_vi: "hàng đạt chất lượng" },
      { term: "負担", reading: "ふたん", meaning_vi: "chịu (chi phí)" },
      { term: "再発防止", reading: "さいはつぼうし", meaning_vi: "phòng ngừa tái diễn" },
    ],
    grammar_notes: [
      { pattern: "〜いたしましたところ", note_vi: "Nêu kết quả sau khi đã làm một việc." },
      { pattern: "〜に努めてまいります", note_vi: "Cam kết nỗ lực lâu dài, văn phong trang trọng." },
    ],
    alternatives: [
      { ja: "{交換|こうかん}のほか、ご{返金|へんきん}でも{対応|たいおう}いたしますが、いかがいたしましょうか。", vi: "Ngoài đổi hàng, chúng tôi cũng có thể hoàn tiền, anh muốn thế nào ạ?", nuance_vi: "Cho khách lựa chọn, chỉ nói khi đã được công ty cho phép." },
    ],
    other_situations: [
      { situation_vi: "Xác nhận sau khi đã đổi hàng", ja: "{交換|こうかん}した{品|しな}に{問題|もんだい}はございませんでしたでしょうか。", vi: "Hàng đã đổi có vấn đề gì không ạ?" },
    ],
    drills: [
      { prompt_vi: "Đề xuất đổi hàng", model_ja: "{良品|りょうひん}と{交換|こうかん}させていただきます。", hint_vi: "Dùng させていただきます." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{送料|そうりょう}はどうなりますか。", npc_vi: "Phí vận chuyển thì sao?",
        options: [
          O("{弊社|へいしゃ}で{負担|ふたん}いたします。ご{安心|あんしん}ください。", "Công ty chúng tôi chịu. Xin anh yên tâm.", "best", "Trả lời dứt khoát, khách yên tâm."),
          O("お{客|きゃく}{様|さま}のほうで{払|はら}っていただけませんか。", "Anh trả giúp được không?", "poor", "Lỗi thuộc bên mình mà bắt khách trả phí là không hợp lý."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 6. Từ chối yêu cầu giảm giá
  {
    key: "cust-discount-decline",
    category: "request-apology",
    level_hint: "N2",
    title: "Từ chối giảm giá quá mức",
    context: "Bà Takahashi đề nghị giảm 20% cho đơn hàng, vượt mức cho phép của công ty ナカシマ.",
    goal: "Từ chối rõ ràng nhưng tôn trọng, giữ quan hệ lâu dài.",
    characters: [
      { name: "高橋", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên ナカシマ" },
    ],
    politeness: "keigo",
    lines: [
      L("高橋", "{今回|こんかい}は{二割|にわり}ほど{値引|ねび}きしてもらえませんか。", "Lần này giảm cho chúng tôi khoảng 20% được không?"),
      L("グエン", "ご{要望|ようぼう}、ありがとうございます。{社内|しゃない}でも{検討|けんとう}いたしました。", "Cảm ơn đề nghị của bà. Chúng tôi đã cân nhắc trong công ty."),
      L("グエン", "{大変|たいへん}{心苦|こころぐる}しいのですが、{二割|にわり}のお{値引|ねび}きはいたしかねます。", "Thật ái ngại, nhưng giảm 20% thì chúng tôi không thể."),
      L("高橋", "{他社|たしゃ}はもっと{安|やす}いと{聞|き}いていますが。", "Tôi nghe nói công ty khác rẻ hơn."),
      L("グエン", "おっしゃることは{理解|りかい}しております。ただ、{品質|ひんしつ}を{保|たも}つには、この{価格|かかく}が{限界|げんかい}でございます。", "Tôi hiểu điều bà nói. Nhưng để giữ chất lượng thì giá này là giới hạn."),
      L("高橋", "そうですか。{残念|ざんねん}ですね。", "Vậy à. Tiếc nhỉ."),
      L("グエン", "ご{期待|きたい}に{沿|そ}えず{申|もう}し{訳|わけ}ございません。{今後|こんご}とも{末|すえ}{永|なが}くお{付|つ}き{合|あ}いいただければ{幸|さいわ}いです。", "Xin lỗi vì không đáp ứng được mong đợi. Rất mong được hợp tác lâu dài với bà."),
    ],
    vocab_notes: [
      { term: "二割", reading: "にわり", meaning_vi: "20 phần trăm" },
      { term: "心苦しい", reading: "こころぐるしい", meaning_vi: "ái ngại, áy náy" },
      { term: "限界", reading: "げんかい", meaning_vi: "giới hạn" },
      { term: "沿う", reading: "そう", meaning_vi: "đáp ứng (mong đợi)" },
    ],
    grammar_notes: [
      { pattern: "〜いたしかねます", note_vi: "Từ chối lịch sự, nghĩa là khó có thể làm." },
      { pattern: "〜ず（沿えず）", note_vi: "Dạng phủ định văn viết, tương đương 〜なくて." },
    ],
    alternatives: [
      { ja: "せっかくのお{話|はなし}ですが、こちらの{条件|じょうけん}ではお{受|う}けいたしかねます。", vi: "Cảm ơn đề nghị, nhưng với điều kiện này chúng tôi không thể nhận.", nuance_vi: "Dứt khoát hơn, dùng khi đã trao đổi nhiều lần." },
    ],
    other_situations: [
      { situation_vi: "Xin mang về hỏi cấp trên", ja: "{一度|いちど}{持|も}ち{帰|かえ}り、{上司|じょうし}と{相談|そうだん}させていただけますか。", vi: "Xin cho tôi mang về trao đổi với cấp trên." },
    ],
    drills: [
      { prompt_vi: "Từ chối giảm giá một cách mềm mỏng", model_ja: "{大変|たいへん}{心苦|こころぐる}しいのですが、お{値引|ねび}きはいたしかねます。", hint_vi: "Câu đệm trước, いたしかねます sau." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{二割|にわり}{引|び}きでお{願|ねが}いできませんか。", npc_vi: "Giảm 20% giúp tôi được không?",
        options: [
          O("{申|もう}し{訳|わけ}ございませんが、そこまでのお{値引|ねび}きは{難|むずか}しい{状況|じょうきょう}でございます。", "Thành thật xin lỗi, giảm đến mức đó thì rất khó.", "best", "Từ chối rõ mà vẫn mềm mỏng."),
          O("それは{無理|むり}ですね。{他|ほか}へどうぞ。", "Không được đâu. Mời sang chỗ khác.", "poor", "Đuổi khách, phá vỡ quan hệ."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-discount-alternative",
    category: "request-apology",
    level_hint: "N3",
    title: "Đề xuất ưu đãi khác thay cho giảm giá",
    context: "Anh Kobayashi muốn giảm thêm. Nguyễn không giảm đơn giá được nhưng có phương án khác đã được trưởng phòng duyệt.",
    goal: "Đưa ưu đãi thay thế và để khách lựa chọn.",
    characters: [
      { name: "小林", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên ナカシマ" },
    ],
    politeness: "keigo",
    lines: [
      L("小林", "もう{少|すこ}し{安|やす}くなりませんか。", "Không bớt thêm được chút nào sao?"),
      L("グエン", "{申|もう}し{訳|わけ}ございません。{単価|たんか}はこれ{以上|いじょう}{下|さ}げることが{難|むずか}しくなっております。", "Xin lỗi anh. Đơn giá khó hạ thêm được nữa."),
      L("グエン", "その{代|か}わりと{言|い}っては{何|なん}ですが、{送料|そうりょう}を{無料|むりょう}にさせていただくのはいかがでしょうか。", "Bù lại, chúng tôi xin miễn phí vận chuyển, anh thấy sao ạ?"),
      L("小林", "{送料|そうりょう}{無料|むりょう}ですか。", "Miễn phí vận chuyển à."),
      L("グエン", "はい。また、{百個|ひゃっこ}{以上|いじょう}のご{注文|ちゅうもん}でしたら、{三|さん}パーセントお{引|ひ}きできます。", "Vâng. Ngoài ra, nếu đặt từ 100 cái trở lên, chúng tôi giảm được 3 phần trăm."),
      L("小林", "それなら、{数量|すうりょう}を{増|ふ}やすことも{考|かんが}えてみます。", "Nếu vậy tôi sẽ tính đến việc tăng số lượng."),
      L("グエン", "ありがとうございます。{両方|りょうほう}の{場合|ばあい}のお{見積|みつも}りをお{送|おく}りいたします。", "Cảm ơn anh. Tôi sẽ gửi báo giá cho cả hai trường hợp."),
    ],
    vocab_notes: [
      { term: "単価", reading: "たんか", meaning_vi: "đơn giá" },
      { term: "無料", reading: "むりょう", meaning_vi: "miễn phí" },
      { term: "数量", reading: "すうりょう", meaning_vi: "số lượng" },
    ],
    grammar_notes: [
      { pattern: "その代わりと言っては何ですが", note_vi: "Mở lời khiêm tốn khi đưa ra phương án bù đắp." },
      { pattern: "〜させていただくのはいかがでしょうか", note_vi: "Đề xuất và để khách quyết định." },
    ],
    alternatives: [
      { ja: "お{値引|ねび}きは{難|むずか}しいのですが、{保証期間|ほしょうきかん}を{延長|えんちょう}することは{可能|かのう}でございます。", vi: "Giảm giá thì khó, nhưng chúng tôi có thể kéo dài thời gian bảo hành.", nuance_vi: "Ưu đãi về dịch vụ thay cho giá; cần được duyệt trước." },
    ],
    other_situations: [
      { situation_vi: "Đề nghị ưu đãi cho lần đặt sau", ja: "{次回|じかい}のご{注文|ちゅうもん}で{特別|とくべつ}{価格|かかく}をご{用意|ようい}いたします。", vi: "Ở lần đặt sau, chúng tôi sẽ có giá đặc biệt cho anh." },
    ],
    drills: [
      { prompt_vi: "Đề xuất miễn phí vận chuyển thay cho giảm giá", model_ja: "{送料|そうりょう}を{無料|むりょう}にさせていただくのはいかがでしょうか。", hint_vi: "Kết bằng いかがでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "もう{少|すこ}し{安|やす}くなりませんか。", npc_vi: "Không bớt thêm được sao?",
        options: [
          O("{単価|たんか}は{難|むずか}しいのですが、{送料|そうりょう}の{面|めん}でご{協力|きょうりょく}させていただけないでしょうか。", "Đơn giá thì khó, nhưng xin cho chúng tôi hỗ trợ về phí vận chuyển.", "best", "Từ chối phần không làm được và đưa lợi ích khác."),
          O("{分|わ}かりました。いくらでもいいですよ。", "Được thôi. Giá bao nhiêu cũng được.", "poor", "Hứa vượt quyền, sau này khó giữ lời."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // 7. Cảm ơn sau buổi gặp
  {
    key: "cust-thanks-after-meeting",
    category: "request-apology",
    level_hint: "N4",
    title: "Gọi điện cảm ơn sau buổi gặp khách",
    context: "Một ngày sau buổi gặp, Nguyễn gọi cho bà Takahashi để cảm ơn và nhắc việc đã hứa.",
    goal: "Cảm ơn khách, nhắc việc tiếp theo và kết thúc cuộc gọi lịch sự.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "高橋", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{高橋|たかはし}{様|さま}、{昨日|きのう}はお{忙|いそが}しい{中|なか}、ありがとうございました。", "Bà Takahashi, cảm ơn bà hôm qua dù bận vẫn tiếp tôi."),
      L("高橋", "こちらこそ、わざわざ{来|き}ていただいて。", "Chính tôi mới phải cảm ơn, anh đã cất công đến."),
      L("グエン", "いろいろなお{話|はなし}が{聞|き}けて、{大変|たいへん}{勉強|べんきょう}になりました。", "Được nghe nhiều điều, tôi học hỏi được rất nhiều."),
      L("高橋", "それはよかったです。{資料|しりょう}の{件|けん}もお{願|ねが}いしますね。", "Vậy thì tốt. Còn vụ tài liệu nữa, nhờ anh nhé."),
      L("グエン", "はい。{今週|こんしゅう}の{金曜日|きんようび}までにお{送|おく}りいたします。", "Vâng. Tôi sẽ gửi trước thứ sáu tuần này."),
      L("高橋", "よろしくお{願|ねが}いします。", "Nhờ anh."),
      L("グエン", "{今後|こんご}ともよろしくお{願|ねが}いいたします。{失礼|しつれい}いたします。", "Từ nay mong bà tiếp tục giúp đỡ. Tôi xin phép."),
    ],
    vocab_notes: [
      { term: "お忙しい中", reading: "おいそがしいなか", meaning_vi: "giữa lúc bận rộn" },
      { term: "わざわざ", reading: "わざわざ", meaning_vi: "cất công" },
      { term: "資料の件", reading: "しりょうのけん", meaning_vi: "việc về tài liệu" },
    ],
    grammar_notes: [
      { pattern: "〜までにお送りいたします", note_vi: "Nêu hạn mình sẽ gửi, dùng khiêm nhường ngữ." },
      { pattern: "〜になりました（勉強になりました）", note_vi: "Cách cảm ơn bằng việc nói mình học được điều gì." },
    ],
    alternatives: [
      { ja: "{昨日|さくじつ}は{貴重|きちょう}なお{時間|じかん}を{賜|たまわ}り、{厚|あつ}く{御礼|おんれい}{申|もう}し{上|あ}げます。", vi: "Xin trân trọng cảm ơn quý khách đã dành thời gian quý báu hôm qua.", nuance_vi: "Văn email rất trang trọng, không hợp để nói chuyện thoải mái." },
    ],
    other_situations: [
      { situation_vi: "Cảm ơn khi được khách mời ăn", ja: "{先日|せんじつ}はごちそうになり、ありがとうございました。", vi: "Cảm ơn anh/chị đã đãi bữa hôm trước." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn khách về buổi gặp hôm qua", model_ja: "{昨日|きのう}はお{忙|いそが}しい{中|なか}、ありがとうございました。", hint_vi: "Thêm お忙しい中 trước lời cảm ơn." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{資料|しりょう}の{件|けん}もお{願|ねが}いしますね。", npc_vi: "Còn vụ tài liệu nữa, nhờ anh nhé.",
        options: [
          O("はい、{金曜日|きんようび}までにお{送|おく}りいたします。", "Vâng, tôi sẽ gửi trước thứ sáu.", "best", "Nhận lời kèm thời hạn cụ thể."),
          O("ああ、そのうち{送|おく}ります。", "À, hôm nào tôi gửi.", "poor", "Mơ hồ và suồng sã, khách không biết chờ đến bao giờ."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "cust-thanks-referral",
    category: "request-apology",
    level_hint: "N2",
    title: "Cảm ơn khách đã giới thiệu đối tác mới",
    context: "Anh Kobayashi giới thiệu cho công ty ナカシマ một đối tác mới. Nguyễn đến cảm ơn trực tiếp.",
    goal: "Bày tỏ lòng biết ơn, báo tiến triển và đáp lại sự tin tưởng.",
    characters: [
      { name: "グエン", role: "Nhân viên ナカシマ" },
      { name: "小林", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "この{度|たび}は{青木|あおき}{工業|こうぎょう}{様|さま}をご{紹介|しょうかい}いただき、{誠|まこと}にありがとうございました。", "Chân thành cảm ơn anh đã giới thiệu công ty Aoki Kogyo cho chúng tôi."),
      L("小林", "いえいえ。お{役|やく}に{立|た}てればいいんですが。", "Không có gì. Mong là giúp được cho các anh."),
      L("グエン", "おかげさまで、{来週|らいしゅう}お{伺|うかが}いすることになりました。", "Nhờ anh mà tuần sau chúng tôi được đến thăm họ."),
      L("小林", "それは{早|はや}いですね。{先方|せんぽう}も{喜|よろこ}ぶと{思|おも}います。", "Nhanh quá nhỉ. Tôi nghĩ bên đó cũng sẽ vui."),
      L("グエン", "{小林|こばやし}{様|さま}のお{顔|かお}をつぶすことのないよう、しっかり{対応|たいおう}いたします。", "Chúng tôi sẽ làm thật chu đáo để không làm anh mất mặt."),
      L("小林", "{期待|きたい}していますよ。", "Tôi kỳ vọng đấy."),
      L("グエン", "{結果|けっか}は{改|あらた}めてご{報告|ほうこく}させていただきます。", "Tôi xin được báo cáo kết quả với anh sau."),
    ],
    vocab_notes: [
      { term: "紹介", reading: "しょうかい", meaning_vi: "giới thiệu" },
      { term: "先方", reading: "せんぽう", meaning_vi: "phía bên kia, đối tác" },
      { term: "顔をつぶす", reading: "かおをつぶす", meaning_vi: "làm mất mặt" },
      { term: "おかげさまで", reading: "おかげさまで", meaning_vi: "nhờ ơn anh/chị" },
    ],
    grammar_notes: [
      { pattern: "〜ことのないよう", note_vi: "Cố gắng để điều không mong muốn không xảy ra, trang trọng." },
      { pattern: "ご〜いただき", note_vi: "Cảm ơn việc đối phương đã làm cho mình." },
    ],
    alternatives: [
      { ja: "{素晴|すば}らしいご{縁|えん}をいただき、{心|こころ}より{感謝|かんしゃ}{申|もう}し{上|あ}げます。", vi: "Chúng tôi chân thành cảm ơn anh đã mang đến mối duyên tuyệt vời.", nuance_vi: "Trang trọng, hợp với thư cảm ơn." },
    ],
    other_situations: [
      { situation_vi: "Báo kết quả cho người giới thiệu", ja: "おかげさまで、ご{契約|けいやく}いただけることになりました。", vi: "Nhờ anh/chị, họ đã đồng ý ký hợp đồng." },
    ],
    drills: [
      { prompt_vi: "Cảm ơn khách đã giới thiệu đối tác", model_ja: "ご{紹介|しょうかい}いただき、{誠|まこと}にありがとうございました。", hint_vi: "ご紹介いただき rồi mới cảm ơn." },
      { prompt_vi: "Hứa sẽ báo cáo kết quả", model_ja: "{結果|けっか}は{改|あらた}めてご{報告|ほうこく}させていただきます。", hint_vi: "Dùng 改めて để nói \"sẽ báo sau\"." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "お{役|やく}に{立|た}てればいいんですが。", npc_vi: "Mong là giúp được cho các anh.",
        options: [
          O("{大変|たいへん}ありがたく{存|ぞん}じます。{結果|けっか}は{必|かなら}ずご{報告|ほうこく}いたします。", "Chúng tôi vô cùng biết ơn. Nhất định sẽ báo cáo kết quả.", "best", "Cảm ơn và hứa báo lại cho người giới thiệu."),
          O("まあ、{仕事|しごと}になるかは{分|わ}かりませんけど。", "Cũng chưa biết có thành việc không đâu.", "poor", "Xem nhẹ thiện ý của người giới thiệu, rất thất lễ."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
