// Lô hội thoại 9 (fintech và đời sống) — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/ngân hàng/số liệu trong bài là hư cấu; thủ tục thực tế tùy từng nơi. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch9 = [
  {
    key: "fin-kyc-documents",
    category: "fintech",
    level_hint: "N3",
    title: "Xác minh danh tính và giấy tờ cần có",
    context: "Khách Nguyễn gọi đến tổng đài ○○銀行 để nâng hạn mức chuyển tiền. Nhân viên cần xác minh danh tính trước.",
    goal: "Hỏi thông tin xác minh một cách lịch sự và giải thích giấy tờ cần nộp.",
    characters: [
      { name: "担当者", role: "Nhân viên ngân hàng" },
      { name: "グエン", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("担当者", "お{手続|てつづ}きの{前|まえ}に、ご{本人|ほんにん}{確認|かくにん}をさせていただきます。", "Trước khi làm thủ tục, tôi xin phép xác minh danh tính của quý khách."),
      L("グエン", "はい、お{願|ねが}いします。", "Vâng, nhờ anh."),
      L("担当者", "お{名前|なまえ}と{生年月日|せいねんがっぴ}をお{伺|うかが}いしてもよろしいでしょうか。", "Tôi có thể hỏi họ tên và ngày sinh của quý khách không ạ?"),
      L("グエン", "グエン・ミンです。{千九百九十五年|せんきゅうひゃくきゅうじゅうごねん}{四月|しがつ}{一日|ついたち}{生|う}まれです。", "Tôi là Nguyễn Minh, sinh ngày 1 tháng 4 năm 1995."),
      L("担当者", "ありがとうございます。{次|つぎ}に、{本人|ほんにん}{確認|かくにん}{書類|しょるい}の{画像|がぞう}をアプリから{送|おく}っていただく{必要|ひつよう}がございます。", "Cảm ơn quý khách. Tiếp theo, quý khách cần gửi ảnh giấy tờ tùy thân qua ứng dụng."),
      L("グエン", "どんな{書類|しょるい}が{使|つか}えますか。", "Những giấy tờ nào dùng được ạ?"),
      L("担当者", "{在留|ざいりゅう}カードや{運転|うんてん}{免許証|めんきょしょう}などがご{利用|りよう}いただけます。{有効|ゆうこう}{期限|きげん}{内|ない}のものをご{用意|ようい}ください。", "Quý khách có thể dùng thẻ lưu trú, bằng lái xe v.v. Xin chuẩn bị giấy tờ còn hạn."),
    ],
    vocab_notes: [
      { term: "本人確認", reading: "ほんにんかくにん", meaning_vi: "xác minh danh tính" },
      { term: "生年月日", reading: "せいねんがっぴ", meaning_vi: "ngày tháng năm sinh" },
      { term: "在留カード", reading: "ざいりゅうカード", meaning_vi: "thẻ lưu trú" },
      { term: "有効期限", reading: "ゆうこうきげん", meaning_vi: "thời hạn hiệu lực" },
    ],
    grammar_notes: [
      { pattern: "〜させていただきます", note_vi: "Dạng khiêm nhường, xin phép làm việc gì đó đối với khách." },
      { pattern: "〜ていただく必要がございます", note_vi: "Nói khách cần làm một việc, lịch sự hơn 〜てください." },
    ],
    alternatives: [
      { ja: "{恐|おそ}れ{入|い}りますが、ご{本人|ほんにん}さまであることを{確認|かくにん}させてください。", vi: "Xin lỗi làm phiền, cho phép tôi xác nhận đúng là quý khách.", nuance_vi: "Mở đầu mềm mại, giảm cảm giác bị kiểm tra." },
    ],
    other_situations: [
      { situation_vi: "Giấy tờ đã hết hạn", ja: "{申|もう}し{訳|わけ}ございませんが、{期限|きげん}が{切|き}れた{書類|しょるい}はご{利用|りよう}いただけません。", vi: "Thành thật xin lỗi, giấy tờ hết hạn thì không dùng được ạ." },
    ],
    drills: [
      { prompt_vi: "Xin phép hỏi ngày sinh của khách", model_ja: "{生年月日|せいねんがっぴ}をお{伺|うかが}いしてもよろしいでしょうか。", hint_vi: "Dùng お伺いする (khiêm nhường của 聞く)." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{本人|ほんにん}{確認|かくにん}{書類|しょるい}を{送|おく}っていただけますか。", npc_vi: "Quý khách gửi giúp giấy tờ tùy thân được không ạ?",
        options: [
          O("はい、{在留|ざいりゅう}カードでもいいですか。", "Vâng, dùng thẻ lưu trú được không ạ?", "best", "Đồng ý và xác nhận loại giấy tờ trước khi gửi.", null),
          O("{面倒|めんどう}だから、{後|あと}でいいでしょう。", "Phiền quá, để sau đi.", "poor", "Nói cộc lốc; thủ tục sẽ không thể tiếp tục nếu chưa xác minh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-kyc-reverify",
    category: "fintech",
    level_hint: "N2",
    title: "Vì sao phải xác minh lại",
    context: "Khách Tran nhận thông báo yêu cầu xác minh lại dù đã đăng ký từ lâu, nên gọi hỏi lý do.",
    goal: "Hỏi lý do xác minh lại và giải thích rõ ràng, trấn an khách.",
    characters: [
      { name: "チャン", role: "Khách hàng" },
      { name: "担当者", role: "Nhân viên hỗ trợ" },
    ],
    politeness: "keigo",
    lines: [
      L("チャン", "{本人|ほんにん}{確認|かくにん}の{再|さい}{手続|てつづ}きをするようにという{通知|つうち}が{来|き}たのですが。", "Tôi nhận được thông báo yêu cầu làm lại thủ tục xác minh danh tính."),
      L("担当者", "ご{不便|ふべん}をおかけして{申|もう}し{訳|わけ}ございません。", "Chúng tôi xin lỗi vì sự bất tiện này."),
      L("チャン", "{口座|こうざ}を{開|ひら}いた{時|とき}に、{一度|いちど}{提出|ていしゅつ}したはずです。", "Lúc mở tài khoản chắc chắn tôi đã nộp một lần rồi."),
      L("担当者", "おっしゃる{通|とお}りでございます。ただ、{不正|ふせい}{利用|りよう}を{防|ふせ}ぐため、{定期的|ていきてき}にお{客様|きゃくさま}の{情報|じょうほう}を{確認|かくにん}しております。", "Đúng như quý khách nói. Tuy vậy, để phòng chống sử dụng trái phép, chúng tôi định kỳ xác nhận lại thông tin khách hàng."),
      L("チャン", "{手続|てつづ}きをしないと、どうなりますか。", "Nếu không làm thì sẽ thế nào ạ?"),
      L("担当者", "{期限|きげん}を{過|す}ぎますと、お{取引|とりひき}の{一部|いちぶ}が{制限|せいげん}される{場合|ばあい}がございます。", "Nếu quá hạn, một số giao dịch có thể bị hạn chế."),
      L("チャン", "{分|わ}かりました。{念|ねん}のため、アプリから{直接|ちょくせつ}{手続|てつづ}きします。", "Tôi hiểu rồi. Để chắc chắn, tôi sẽ làm trực tiếp từ ứng dụng."),
      L("担当者", "はい、それが{安全|あんぜん}でございます。メール{内|ない}のリンクは{開|ひら}かないようご{注意|ちゅうい}ください。", "Vâng, cách đó an toàn ạ. Xin quý khách lưu ý không mở liên kết trong email."),
    ],
    vocab_notes: [
      { term: "再手続き", reading: "さいてつづき", meaning_vi: "làm lại thủ tục" },
      { term: "不正利用", reading: "ふせいりよう", meaning_vi: "sử dụng trái phép" },
      { term: "定期的", reading: "ていきてき", meaning_vi: "định kỳ" },
      { term: "制限", reading: "せいげん", meaning_vi: "hạn chế" },
    ],
    grammar_notes: [
      { pattern: "〜はずです", note_vi: "Nói điều mình tin là đúng dựa trên căn cứ, ở đây là đã từng nộp giấy tờ." },
      { pattern: "〜場合がございます", note_vi: "Báo khả năng xảy ra một cách lịch sự, không khẳng định chắc." },
    ],
    alternatives: [
      { ja: "お{客様|きゃくさま}の{大切|たいせつ}な{資産|しさん}を{守|まも}るため、ご{協力|きょうりょく}をお{願|ねが}い{申|もう}し{上|あ}げます。", vi: "Để bảo vệ tài sản quý giá của quý khách, rất mong quý khách hợp tác.", nuance_vi: "Rất trang trọng, hay gặp trong thông báo của ngân hàng." },
    ],
    other_situations: [
      { situation_vi: "Khách nghi thông báo là lừa đảo", ja: "この{通知|つうち}が{本物|ほんもの}かどうか、{確認|かくにん}していただけますか。", vi: "Anh kiểm tra giúp thông báo này có phải thật không ạ?" },
    ],
    drills: [
      { prompt_vi: "Giải thích mục đích xác minh lại", model_ja: "{不正|ふせい}{利用|りよう}を{防|ふせ}ぐため、{定期的|ていきてき}に{確認|かくにん}しております。", hint_vi: "Nêu mục đích bằng 〜ため trước." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "なぜもう{一度|いちど}{確認|かくにん}が{必要|ひつよう}なんですか。", npc_vi: "Sao lại phải xác minh thêm lần nữa?",
        options: [
          O("{不正|ふせい}{利用|りよう}を{防|ふせ}ぐために、{定期的|ていきてき}に{確認|かくにん}させていただいております。", "Để phòng chống sử dụng trái phép, chúng tôi xin phép xác nhận định kỳ ạ.", "best", "Nêu lý do cụ thể bằng kính ngữ, khách dễ chấp nhận.", null),
          O("ルールですから、{仕方|しかた}がありません。", "Quy định mà, chịu thôi.", "poor", "Không giải thích lý do, khách dễ bực hơn.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-account-form",
    category: "fintech",
    level_hint: "N4",
    title: "Điền thông tin mở tài khoản",
    context: "Nguyễn đến quầy ○○銀行 để mở tài khoản đầu tiên ở Nhật. Nhân viên hướng dẫn điền đơn.",
    goal: "Hiểu hướng dẫn điền đơn và hỏi lại chỗ chưa rõ.",
    characters: [
      { name: "行員", role: "Nhân viên quầy" },
      { name: "グエン", role: "Khách hàng" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、{口座|こうざ}を{作|つく}りたいんですが。", "Xin lỗi, tôi muốn mở tài khoản ạ."),
      L("行員", "はい、こちらの{申込書|もうしこみしょ}にご{記入|きにゅう}ください。", "Vâng, anh vui lòng điền vào đơn đăng ký này."),
      L("グエン", "{名前|なまえ}はカタカナで{書|か}きますか。", "Họ tên viết bằng katakana ạ?"),
      L("行員", "はい、フリガナの{欄|らん}はカタカナでお{願|ねが}いします。", "Vâng, ô phiên âm thì viết bằng katakana ạ."),
      L("グエン", "この「ご{職業|しょくぎょう}」は{何|なん}と{書|か}けばいいですか。", "Ô \"nghề nghiệp\" này tôi nên viết gì ạ?"),
      L("行員", "{会社員|かいしゃいん}でしたら、こちらに{丸|まる}を{付|つ}けてください。", "Nếu anh là nhân viên công ty thì khoanh tròn vào đây."),
      L("グエン", "はい。{書|か}き{終|お}わりました。", "Vâng. Tôi viết xong rồi."),
      L("行員", "ありがとうございます。{内容|ないよう}を{確認|かくにん}いたします。", "Cảm ơn anh. Tôi xin kiểm tra nội dung."),
    ],
    vocab_notes: [
      { term: "口座", reading: "こうざ", meaning_vi: "tài khoản ngân hàng" },
      { term: "申込書", reading: "もうしこみしょ", meaning_vi: "đơn đăng ký" },
      { term: "記入", reading: "きにゅう", meaning_vi: "điền (vào mẫu đơn)" },
      { term: "職業", reading: "しょくぎょう", meaning_vi: "nghề nghiệp" },
    ],
    grammar_notes: [
      { pattern: "〜ばいいですか", note_vi: "Hỏi nên làm thế nào: 何と書けばいいですか (nên viết gì)." },
      { pattern: "〜終わる（書き終わりました）", note_vi: "Ghép vào thể ます để nói đã làm xong một việc." },
    ],
    alternatives: [
      { ja: "{口座|こうざ}の{開設|かいせつ}をお{願|ねが}いしたいのですが。", vi: "Tôi muốn nhờ mở tài khoản ạ.", nuance_vi: "Trang trọng hơn 作りたいんですが." },
    ],
    other_situations: [
      { situation_vi: "Viết sai và xin đơn mới", ja: "{間違|まちが}えてしまいました。{新|あたら}しい{用紙|ようし}をもらえますか。", vi: "Tôi viết nhầm mất rồi. Cho tôi xin tờ mới được không?" },
    ],
    drills: [
      { prompt_vi: "Hỏi nên viết gì vào ô này", model_ja: "ここは{何|なん}と{書|か}けばいいですか。", hint_vi: "Dùng 何と書けばいいですか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "こちらの{申込書|もうしこみしょ}にご{記入|きにゅう}ください。", npc_vi: "Vui lòng điền vào đơn này.",
        options: [
          O("はい、{分|わ}かりました。ボールペンをお{借|か}りできますか。", "Vâng ạ. Cho tôi mượn bút bi được không?", "best", "Nhận lời và nhờ thêm một cách lịch sự.", null),
          O("あなたが{書|か}いてください。", "Cô viết đi.", "poor", "Đơn mở tài khoản thường phải tự điền, lại nói như ra lệnh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-account-card",
    category: "fintech",
    level_hint: "N3",
    title: "Thời gian xử lý và nhận thẻ",
    context: "Sau khi nộp đơn mở tài khoản, Nguyễn hỏi bao giờ có thẻ và nhận bằng cách nào.",
    goal: "Hỏi thời gian xử lý, cách nhận thẻ và phải làm gì khi vắng nhà.",
    characters: [
      { name: "グエン", role: "Khách hàng" },
      { name: "行員", role: "Nhân viên quầy" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "キャッシュカードは{今日|きょう}もらえますか。", "Hôm nay tôi nhận được thẻ rút tiền không ạ?"),
      L("行員", "{申|もう}し{訳|わけ}ございません。カードは{後日|ごじつ}、ご{自宅|じたく}へ{郵送|ゆうそう}いたします。", "Rất xin lỗi. Thẻ sẽ được gửi bưu điện đến nhà anh sau."),
      L("グエン", "どのくらいかかりますか。", "Mất khoảng bao lâu ạ?"),
      L("行員", "{審査|しんさ}がありますので、{一週間|いっしゅうかん}から{二週間|にしゅうかん}ほどでお{届|とど}けする{予定|よてい}です。", "Vì có khâu thẩm định nên dự kiến khoảng một đến hai tuần sẽ đến."),
      L("グエン", "{昼間|ひるま}は{仕事|しごと}で{家|いえ}にいないことが{多|おお}いんですが。", "Ban ngày tôi đi làm nên thường không có nhà."),
      L("行員", "ご{不在|ふざい}の{場合|ばあい}は{不在票|ふざいひょう}が{入|はい}りますので、{再配達|さいはいたつ}をご{依頼|いらい}ください。", "Nếu vắng nhà sẽ có phiếu báo vắng, anh vui lòng yêu cầu phát lại."),
      L("グエン", "{分|わ}かりました。{届|とど}くのを{待|ま}ちます。", "Tôi hiểu rồi. Tôi sẽ đợi thẻ đến."),
    ],
    vocab_notes: [
      { term: "郵送", reading: "ゆうそう", meaning_vi: "gửi qua bưu điện" },
      { term: "審査", reading: "しんさ", meaning_vi: "thẩm định, xét duyệt" },
      { term: "不在票", reading: "ふざいひょう", meaning_vi: "phiếu báo người nhận vắng nhà" },
      { term: "再配達", reading: "さいはいたつ", meaning_vi: "phát lại bưu phẩm" },
    ],
    grammar_notes: [
      { pattern: "〜ことが多いんですが", note_vi: "Nêu hoàn cảnh thường gặp để người nghe đưa hướng giải quyết." },
      { pattern: "お〜する（お届けする）", note_vi: "Khiêm nhường ngữ cho hành động của phía mình đối với khách." },
    ],
    alternatives: [
      { ja: "カードはいつ{頃|ごろ}{届|とど}きますでしょうか。", vi: "Khoảng khi nào thẻ sẽ đến ạ?", nuance_vi: "Hỏi thời điểm một cách mềm mại, lịch sự." },
    ],
    other_situations: [
      { situation_vi: "Thẻ quá hạn mà chưa đến", ja: "{二週間|にしゅうかん}{過|す}ぎても{届|とど}かないのですが、{確認|かくにん}していただけますか。", vi: "Đã quá hai tuần mà thẻ chưa đến, anh chị kiểm tra giúp được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Hỏi mất bao lâu", model_ja: "カードが{届|とど}くまで、どのくらいかかりますか。", hint_vi: "〜まで nghĩa là cho đến khi." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "カードは{後日|ごじつ}{郵送|ゆうそう}いたします。", npc_vi: "Thẻ sẽ được gửi bưu điện sau ạ.",
        options: [
          O("{分|わ}かりました。{何日|なんにち}ぐらいで{届|とど}きますか。", "Tôi hiểu rồi. Khoảng mấy ngày thì đến ạ?", "best", "Xác nhận đã hiểu và hỏi thêm thông tin cần thiết.", null),
          O("えー、{今|いま}すぐ{出|だ}してください。", "Ơ, đưa ngay bây giờ đi.", "poor", "Đòi hỏi điều không làm được, gây khó cho nhân viên.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-transfer-missing",
    category: "fintech",
    level_hint: "N4",
    title: "Báo chuyển tiền chưa đến",
    context: "Khách Le chuyển tiền cho chủ nhà hôm qua nhưng bên nhận nói chưa thấy, nên gọi đến tổng đài.",
    goal: "Trình bày sự cố, cung cấp ngày giờ và số tiền cho nhân viên.",
    characters: [
      { name: "レ", role: "Khách hàng" },
      { name: "担当者", role: "Nhân viên tổng đài" },
    ],
    politeness: "polite",
    lines: [
      L("レ", "すみません、{昨日|きのう}{振|ふ}り{込|こ}んだお{金|かね}が、まだ{届|とど}いていないようなんです。", "Xin lỗi, tiền tôi chuyển hôm qua hình như vẫn chưa đến."),
      L("担当者", "ご{心配|しんぱい}をおかけしております。{何時|なんじ}ごろお{手続|てつづ}きされましたか。", "Xin lỗi đã làm quý khách lo lắng. Quý khách làm thủ tục lúc khoảng mấy giờ ạ?"),
      L("レ", "{夜|よる}の{八時|はちじ}ごろです。", "Khoảng 8 giờ tối."),
      L("担当者", "{金額|きんがく}を{教|おし}えていただけますか。", "Quý khách cho tôi biết số tiền được không ạ?"),
      L("レ", "{六万円|ろくまんえん}です。{家賃|やちん}なので、{急|いそ}いでいます。", "Sáu vạn yên. Là tiền nhà nên tôi đang gấp."),
      L("担当者", "{承知|しょうち}いたしました。{夜|よる}のお{振込|ふりこみ}は、{翌|よく}{営業日|えいぎょうび}の{扱|あつか}いになる{場合|ばあい}がございます。", "Tôi đã rõ. Chuyển khoản buổi tối có thể được xử lý vào ngày làm việc kế tiếp."),
      L("レ", "そうなんですか。{念|ねん}のため、{調|しら}べてもらえますか。", "Vậy ạ. Để chắc chắn, anh tra giúp tôi được không?"),
    ],
    vocab_notes: [
      { term: "振り込む", reading: "ふりこむ", meaning_vi: "chuyển khoản" },
      { term: "金額", reading: "きんがく", meaning_vi: "số tiền" },
      { term: "家賃", reading: "やちん", meaning_vi: "tiền thuê nhà" },
      { term: "翌営業日", reading: "よくえいぎょうび", meaning_vi: "ngày làm việc kế tiếp" },
    ],
    grammar_notes: [
      { pattern: "〜ていないようなんです", note_vi: "Báo sự cố theo cách nhẹ nhàng: hình như chưa..." },
      { pattern: "〜なので", note_vi: "Nêu lý do, mềm hơn だから khi giải thích với người khác." },
    ],
    alternatives: [
      { ja: "{振込|ふりこみ}が{相手|あいて}の{口座|こうざ}に{反映|はんえい}されていないようなのですが。", vi: "Khoản chuyển có vẻ chưa được ghi nhận vào tài khoản người nhận.", nuance_vi: "Dùng từ 反映 chính xác và trang trọng hơn." },
    ],
    other_situations: [
      { situation_vi: "Nhập nhầm tài khoản người nhận", ja: "{振込先|ふりこみさき}を{間違|まちが}えてしまったかもしれません。", vi: "Có lẽ tôi đã chuyển nhầm người nhận." },
    ],
    drills: [
      { prompt_vi: "Báo tiền chuyển hôm qua chưa đến", model_ja: "{昨日|きのう}{振|ふ}り{込|こ}んだお{金|かね}が、まだ{届|とど}いていないんです。", hint_vi: "Đặt mệnh đề bổ nghĩa 昨日振り込んだ trước お金." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{何時|なんじ}ごろお{手続|てつづ}きされましたか。", npc_vi: "Quý khách làm thủ tục khoảng mấy giờ ạ?",
        options: [
          O("{昨日|きのう}の{夜|よる}{八時|はちじ}ごろです。", "Khoảng 8 giờ tối hôm qua.", "best", "Trả lời cụ thể cả ngày và giờ, dễ tra cứu.", null),
          O("そんなこと、そちらで{分|わ}かるでしょう。", "Chuyện đó bên anh phải biết chứ.", "poor", "Gắt gỏng và không cung cấp thông tin, việc tra cứu chậm lại.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-transfer-callback",
    category: "fintech",
    level_hint: "N2",
    title: "Kiểm tra giao dịch và hẹn gọi lại",
    context: "Nhân viên đã tra cứu khoản chuyển của khách Le nhưng cần hỏi ngân hàng nhận, nên hẹn báo lại.",
    goal: "Báo tình hình tra cứu, hẹn thời điểm liên lạc lại và xác nhận số gọi.",
    characters: [
      { name: "担当者", role: "Nhân viên ngân hàng" },
      { name: "レ", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("担当者", "お{待|ま}たせいたしました。{当行|とうこう}からの{送金|そうきん}{手続|てつづ}きは{完了|かんりょう}しておりました。", "Xin lỗi để quý khách chờ. Thủ tục gửi tiền từ phía ngân hàng chúng tôi đã hoàn tất."),
      L("レ", "では、どうして{届|とど}いていないのでしょうか。", "Vậy tại sao tiền vẫn chưa đến ạ?"),
      L("担当者", "{受取側|うけとりがわ}の{銀行|ぎんこう}に{確認|かくにん}する{必要|ひつよう}がございます。{少々|しょうしょう}お{時間|じかん}をいただけますでしょうか。", "Cần xác nhận với ngân hàng phía nhận. Xin quý khách cho chúng tôi chút thời gian."),
      L("レ", "いつまでに{分|わ}かりますか。", "Đến khi nào thì biết được ạ?"),
      L("担当者", "{本日|ほんじつ}の{午後|ごご}{三時|さんじ}までに、{状況|じょうきょう}をお{電話|でんわ}でご{報告|ほうこく}いたします。", "Trước 3 giờ chiều nay, tôi sẽ gọi điện báo tình hình."),
      L("レ", "では、この{番号|ばんごう}にお{願|ねが}いします。{出|で}られなかったら、{折|お}り{返|かえ}します。", "Vậy xin gọi vào số này. Nếu không nghe máy được tôi sẽ gọi lại."),
      L("担当者", "かしこまりました。{結果|けっか}が{出|で}ていない{場合|ばあい}でも、{一度|いちど}ご{連絡|れんらく}いたします。", "Tôi đã rõ. Dù chưa có kết quả, tôi vẫn sẽ liên lạc một lần."),
    ],
    vocab_notes: [
      { term: "当行", reading: "とうこう", meaning_vi: "ngân hàng chúng tôi" },
      { term: "受取側", reading: "うけとりがわ", meaning_vi: "phía nhận" },
      { term: "状況", reading: "じょうきょう", meaning_vi: "tình hình" },
      { term: "折り返す", reading: "おりかえす", meaning_vi: "gọi lại" },
    ],
    grammar_notes: [
      { pattern: "〜までに", note_vi: "Chỉ hạn chót để một việc hoàn thành (khác まで là kéo dài liên tục)." },
      { pattern: "〜ない場合でも", note_vi: "Cam kết vẫn làm dù điều kiện chưa đạt." },
    ],
    alternatives: [
      { ja: "{確認|かくにん}が{取|と}れ{次第|しだい}、こちらからご{連絡|れんらく}{差|さ}し{上|あ}げます。", vi: "Ngay khi xác nhận xong, chúng tôi sẽ chủ động liên lạc.", nuance_vi: "〜次第 nghĩa là ngay khi; dùng khi chưa hẹn được giờ cụ thể." },
    ],
    other_situations: [
      { situation_vi: "Báo trễ hẹn và xin thêm thời gian", ja: "{大変|たいへん}{申|もう}し{訳|わけ}ございません。{確認|かくにん}にもう{少|すこ}しお{時間|じかん}がかかりそうです。", vi: "Thành thật xin lỗi. Việc xác nhận có vẻ cần thêm chút thời gian." },
    ],
    drills: [
      { prompt_vi: "Hẹn báo lại trước 3 giờ", model_ja: "{三時|さんじ}までにお{電話|でんわ}でご{報告|ほうこく}いたします。", hint_vi: "ご報告いたします là khiêm nhường ngữ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "いつまでに{分|わ}かりますか。", npc_vi: "Đến khi nào thì biết được?",
        options: [
          O("{本日|ほんじつ}の{三時|さんじ}までにご{連絡|れんらく}いたします。", "Trước 3 giờ hôm nay tôi sẽ liên lạc ạ.", "best", "Đưa mốc thời gian rõ ràng giúp khách yên tâm.", null),
          O("ちょっと{分|わ}かりませんね。そのうち{届|とど}くと{思|おも}います。", "Tôi cũng không rõ. Chắc rồi sẽ đến thôi.", "poor", "Mơ hồ, không có hạn và không nhận trách nhiệm theo dõi.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-fraud-alert",
    category: "fintech",
    level_hint: "N3",
    title: "Thông báo giao dịch đáng ngờ",
    context: "Hệ thống phát hiện một giao dịch thẻ bất thường lúc nửa đêm. Nhân viên gọi cho khách Phạm để xác nhận.",
    goal: "Thông báo giao dịch nghi ngờ, hỏi khách xác nhận và hướng xử lý, không hỏi mật khẩu.",
    characters: [
      { name: "担当者", role: "Nhân viên công ty thẻ" },
      { name: "ファム", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("担当者", "○○カードでございます。ファム{様|さま}のカードで、{気|き}になるご{利用|りよう}がありましたので、お{電話|でんわ}いたしました。", "Đây là công ty thẻ ○○. Thẻ của quý khách Phạm có một giao dịch đáng lưu ý nên chúng tôi gọi điện."),
      L("ファム", "えっ、どんな{利用|りよう}ですか。", "Ơ, giao dịch thế nào ạ?"),
      L("担当者", "{今日|きょう}の{午前|ごぜん}{二時|にじ}ごろ、{海外|かいがい}のサイトで{三万円|さんまんえん}のお{支払|しはら}いがございました。お{心当|こころあ}たりはございますか。", "Khoảng 2 giờ sáng nay có khoản thanh toán 3 vạn yên trên một trang nước ngoài. Quý khách có biết về khoản này không ạ?"),
      L("ファム", "いいえ、{全然|ぜんぜん}ありません。その{時間|じかん}は{寝|ね}ていました。", "Không, hoàn toàn không. Giờ đó tôi đang ngủ."),
      L("担当者", "{承知|しょうち}いたしました。{安全|あんぜん}のため、カードのご{利用|りよう}を{停止|ていし}させていただきます。", "Tôi đã rõ. Để an toàn, chúng tôi xin phép ngừng sử dụng thẻ."),
      L("ファム", "お{願|ねが}いします。{番号|ばんごう}や{暗証番号|あんしょうばんごう}を{伝|つた}える{必要|ひつよう}はありますか。", "Nhờ anh. Tôi có cần đọc số thẻ hay mã PIN không?"),
      L("担当者", "いいえ、お{電話|でんわ}で{暗証番号|あんしょうばんごう}をお{聞|き}きすることはございません。{新|あたら}しいカードは{後日|ごじつ}お{送|おく}りします。", "Không ạ, chúng tôi không bao giờ hỏi mã PIN qua điện thoại. Thẻ mới sẽ được gửi sau."),
    ],
    vocab_notes: [
      { term: "心当たり", reading: "こころあたり", meaning_vi: "điều mình biết, nhớ ra" },
      { term: "停止", reading: "ていし", meaning_vi: "tạm ngừng, khóa" },
      { term: "暗証番号", reading: "あんしょうばんごう", meaning_vi: "mã PIN" },
      { term: "支払い", reading: "しはらい", meaning_vi: "thanh toán" },
    ],
    grammar_notes: [
      { pattern: "〜ことはございません", note_vi: "Khẳng định phía mình không bao giờ làm việc đó, lịch sự." },
      { pattern: "〜ので（理由）", note_vi: "Nêu lý do gọi điện một cách nhã nhặn." },
    ],
    alternatives: [
      { ja: "こちらのお{取引|とりひき}は、お{客様|きゃくさま}ご{本人|ほんにん}によるものでしょうか。", vi: "Giao dịch này có phải do chính quý khách thực hiện không ạ?", nuance_vi: "Hỏi thẳng nhưng vẫn lịch sự, không ám chỉ lỗi của khách." },
    ],
    other_situations: [
      { situation_vi: "Khách muốn tự gọi lại để chắc chắn không phải lừa đảo", ja: "カードの{裏|うら}の{番号|ばんごう}に、こちらからかけ{直|なお}してもいいですか。", vi: "Tôi tự gọi lại vào số ở mặt sau thẻ được không?" },
    ],
    drills: [
      { prompt_vi: "Hỏi khách có biết về giao dịch không", model_ja: "こちらのご{利用|りよう}に、お{心当|こころあ}たりはございますか。", hint_vi: "Dùng お心当たり." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "こちらのお{支払|しはら}いに、お{心当|こころあ}たりはございますか。", npc_vi: "Quý khách có biết về khoản thanh toán này không?",
        options: [
          O("いいえ、{使|つか}った{覚|おぼ}えはありません。カードを{止|と}めてください。", "Không, tôi không nhớ là đã dùng. Xin khóa thẻ giúp.", "best", "Trả lời dứt khoát và yêu cầu khóa ngay.", null),
          O("たぶん{大丈夫|だいじょうぶ}です。よく{分|わ}かりませんけど。", "Chắc không sao đâu. Tôi cũng không rõ.", "poor", "Trả lời mập mờ với giao dịch nghi ngờ rất nguy hiểm.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "fin-card-lost",
    category: "fintech",
    level_hint: "N4",
    title: "Báo mất thẻ và yêu cầu khóa",
    context: "Đỗ làm rơi ví trên tàu, gọi ngay đến tổng đài để khóa thẻ ngân hàng.",
    goal: "Báo mất thẻ, yêu cầu khóa và hỏi việc cấp lại.",
    characters: [
      { name: "ドー", role: "Khách hàng" },
      { name: "担当者", role: "Nhân viên tổng đài" },
    ],
    politeness: "polite",
    lines: [
      L("ドー", "もしもし、カードをなくしてしまいました。すぐ{止|と}めてください。", "Alô, tôi làm mất thẻ rồi. Xin khóa ngay giúp tôi."),
      L("担当者", "{承知|しょうち}いたしました。まず、お{名前|なまえ}をお{願|ねが}いいたします。", "Tôi đã rõ. Trước hết xin quý khách cho biết họ tên."),
      L("ドー", "ドー・ランと{申|もう}します。", "Tôi là Đỗ Lan."),
      L("担当者", "いつ、どこでなくされましたか。", "Quý khách làm mất khi nào, ở đâu ạ?"),
      L("ドー", "{今朝|けさ}、{電車|でんしゃ}の{中|なか}で{財布|さいふ}ごと{落|お}としたと{思|おも}います。", "Tôi nghĩ sáng nay đã làm rơi cả ví trên tàu."),
      L("担当者", "ただいまカードを{停止|ていし}いたしました。これでもう{使|つか}えませんので、ご{安心|あんしん}ください。", "Tôi vừa khóa thẻ xong. Từ giờ không dùng được nữa nên quý khách yên tâm."),
      L("ドー", "よかったです。{新|あたら}しいカードは{作|つく}れますか。", "May quá. Tôi làm thẻ mới được không?"),
      L("担当者", "はい、{再発行|さいはっこう}の{手続|てつづ}きをご{案内|あんない}いたします。{警察|けいさつ}にもお{届|とど}けください。", "Vâng, tôi sẽ hướng dẫn thủ tục cấp lại. Quý khách cũng nên trình báo cảnh sát."),
    ],
    vocab_notes: [
      { term: "財布", reading: "さいふ", meaning_vi: "ví" },
      { term: "落とす", reading: "おとす", meaning_vi: "làm rơi" },
      { term: "再発行", reading: "さいはっこう", meaning_vi: "cấp lại" },
      { term: "届ける", reading: "とどける", meaning_vi: "trình báo, khai báo" },
    ],
    grammar_notes: [
      { pattern: "〜てしまいました", note_vi: "Diễn tả việc đáng tiếc đã lỡ xảy ra." },
      { pattern: "名詞＋ごと", note_vi: "Cả cái đó luôn: 財布ごと (cả ví)." },
    ],
    alternatives: [
      { ja: "カードを{紛失|ふんしつ}したので、{利用|りよう}{停止|ていし}をお{願|ねが}いします。", vi: "Tôi bị mất thẻ, xin ngừng sử dụng giúp.", nuance_vi: "紛失 và 利用停止 là từ chuẩn khi làm việc với ngân hàng." },
    ],
    other_situations: [
      { situation_vi: "Tìm lại được thẻ sau khi đã báo khóa", ja: "なくしたと{思|おも}ったカードが{見|み}つかったんですが。", vi: "Cái thẻ tôi tưởng mất đã tìm thấy rồi ạ." },
    ],
    drills: [
      { prompt_vi: "Báo mất thẻ và xin khóa", model_ja: "カードをなくしてしまったので、{止|と}めてください。", hint_vi: "Nêu sự việc bằng 〜てしまった rồi mới yêu cầu." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "いつ、どこでなくされましたか。", npc_vi: "Quý khách làm mất khi nào, ở đâu?",
        options: [
          O("{今朝|けさ}、{電車|でんしゃ}の{中|なか}だと{思|おも}います。", "Tôi nghĩ là trên tàu sáng nay.", "best", "Nêu thời gian và địa điểm, có と思います khi chưa chắc.", null),
          O("それより、{早|はや}くして！", "Chuyện đó để sau, làm nhanh lên!", "poor", "Gấp gáp dễ hiểu nhưng thiếu thông tin thì việc xử lý càng chậm.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-clinic-reception",
    category: "hospital",
    level_hint: "N5",
    title: "Đăng ký ở quầy lễ tân phòng khám",
    context: "Nguyễn bị sốt, lần đầu đến một phòng khám gần nhà.",
    goal: "Trả lời câu hỏi của lễ tân, đưa thẻ bảo hiểm và nhận phiếu hỏi bệnh.",
    characters: [
      { name: "受付", role: "Lễ tân phòng khám" },
      { name: "グエン", role: "Bệnh nhân" },
    ],
    politeness: "polite",
    lines: [
      L("受付", "こんにちは。こちらは{初|はじ}めてですか。", "Xin chào. Anh đến đây lần đầu phải không?"),
      L("グエン", "はい、{初|はじ}めてです。", "Vâng, lần đầu ạ."),
      L("受付", "{保険証|ほけんしょう}はお{持|も}ちですか。", "Anh có mang thẻ bảo hiểm không ạ?"),
      L("グエン", "はい、これです。", "Vâng, đây ạ."),
      L("受付", "では、この{問診票|もんしんひょう}を{書|か}いてください。", "Vậy anh điền phiếu hỏi bệnh này nhé."),
      L("グエン", "すみません、{漢字|かんじ}があまり{読|よ}めません。", "Xin lỗi, tôi không đọc được nhiều chữ Hán."),
      L("受付", "{大丈夫|だいじょうぶ}ですよ。{一緒|いっしょ}に{見|み}ましょう。{熱|ねつ}はありますか。", "Không sao đâu. Mình cùng xem nhé. Anh có sốt không?"),
      L("グエン", "はい、{三十八度|さんじゅうはちど}あります。", "Vâng, tôi sốt 38 độ."),
    ],
    vocab_notes: [
      { term: "保険証", reading: "ほけんしょう", meaning_vi: "thẻ bảo hiểm y tế" },
      { term: "問診票", reading: "もんしんひょう", meaning_vi: "phiếu hỏi bệnh" },
      { term: "熱", reading: "ねつ", meaning_vi: "sốt" },
      { term: "初めて", reading: "はじめて", meaning_vi: "lần đầu" },
    ],
    grammar_notes: [
      { pattern: "〜があまり〜ません", note_vi: "Không ... lắm: 漢字があまり読めません." },
      { pattern: "〜ましょう", note_vi: "Đề nghị cùng làm một việc." },
    ],
    alternatives: [
      { ja: "ひらがなで{書|か}いてもいいですか。", vi: "Tôi viết bằng hiragana được không ạ?", nuance_vi: "Xin phép ngắn gọn khi chưa viết được chữ Hán." },
    ],
    other_situations: [
      { situation_vi: "Hỏi phải đợi bao lâu", ja: "どのぐらい{待|ま}ちますか。", vi: "Phải đợi khoảng bao lâu ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói mình đang sốt 38 độ", model_ja: "{熱|ねつ}が{三十八度|さんじゅうはちど}あります。", hint_vi: "熱が + số độ + あります." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{保険証|ほけんしょう}はお{持|も}ちですか。", npc_vi: "Anh có mang thẻ bảo hiểm không?",
        options: [
          O("はい、お{願|ねが}いします。", "Vâng, gửi chị ạ.", "best", "Vừa đưa thẻ vừa nói お願いします rất tự nhiên.", null),
          O("なんで{見|み}せるの？", "Sao phải cho xem?", "poor", "Nói trống không với lễ tân nghe rất bất lịch sự.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-doctor-symptoms",
    category: "hospital",
    level_hint: "N4",
    title: "Kể triệu chứng với bác sĩ",
    context: "Vào phòng khám, Nguyễn kể triệu chứng và nghe bác sĩ dặn dò.",
    goal: "Mô tả triệu chứng, thời điểm bắt đầu và hiểu lời dặn.",
    characters: [
      { name: "医者", role: "Bác sĩ" },
      { name: "グエン", role: "Bệnh nhân" },
    ],
    politeness: "polite",
    lines: [
      L("医者", "どうしましたか。", "Anh bị làm sao?"),
      L("グエン", "{昨日|きのう}から{喉|のど}が{痛|いた}くて、{咳|せき}も{出|で}ます。", "Từ hôm qua tôi đau họng, còn ho nữa."),
      L("医者", "{体|からだ}はだるいですか。", "Người có mệt rã rời không?"),
      L("グエン", "はい、{少|すこ}しだるいです。{食欲|しょくよく}もあまりありません。", "Vâng, hơi mệt. Cũng không muốn ăn lắm."),
      L("医者", "では、{口|くち}を{開|あ}けてください。……{喉|のど}が{赤|あか}いですね。たぶん{風邪|かぜ}でしょう。", "Vậy anh há miệng ra. ... Họng đỏ đấy. Có lẽ là cảm."),
      L("グエン", "{仕事|しごと}に{行|い}ってもいいですか。", "Tôi đi làm được không ạ?"),
      L("医者", "{熱|ねつ}が{下|さ}がるまでは、{休|やす}んだほうがいいですよ。{水分|すいぶん}をよく{取|と}ってください。", "Đến khi hạ sốt thì nên nghỉ. Nhớ uống nhiều nước."),
      L("グエン", "{分|わ}かりました。ありがとうございます。", "Tôi hiểu rồi. Cảm ơn bác sĩ."),
    ],
    vocab_notes: [
      { term: "喉", reading: "のど", meaning_vi: "cổ họng" },
      { term: "咳", reading: "せき", meaning_vi: "ho" },
      { term: "食欲", reading: "しょくよく", meaning_vi: "cảm giác thèm ăn" },
      { term: "水分", reading: "すいぶん", meaning_vi: "nước (bổ sung cho cơ thể)" },
    ],
    grammar_notes: [
      { pattern: "〜くて、〜も", note_vi: "Nối nhiều triệu chứng: 痛くて、咳も出ます." },
      { pattern: "〜までは、〜たほうがいい", note_vi: "Khuyên nên làm gì cho đến khi một điều kiện đạt được." },
    ],
    alternatives: [
      { ja: "{昨日|きのう}の{夜|よる}から{喉|のど}の{調子|ちょうし}が{悪|わる}いんです。", vi: "Từ tối qua họng tôi khó chịu.", nuance_vi: "調子が悪い dùng khi khó tả chính xác cảm giác." },
    ],
    other_situations: [
      { situation_vi: "Xin giấy khám bệnh để nộp công ty", ja: "{会社|かいしゃ}に{出|だ}す{診断書|しんだんしょ}をお{願|ねが}いできますか。", vi: "Bác sĩ cấp giúp giấy chẩn đoán để nộp công ty được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói đau đầu từ sáng nay", model_ja: "{今朝|けさ}から{頭|あたま}が{痛|いた}いんです。", hint_vi: "Thời điểm + から + bộ phận + が痛い." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どうしましたか。", npc_vi: "Anh bị làm sao?",
        options: [
          O("{昨日|きのう}から{喉|のど}が{痛|いた}いんです。", "Từ hôm qua tôi bị đau họng.", "best", "Nêu triệu chứng kèm thời điểm, bác sĩ dễ chẩn đoán.", null),
          O("{薬|くすり}だけください。", "Cho tôi thuốc thôi.", "poor", "Không kể triệu chứng thì bác sĩ không thể kê đơn phù hợp.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-pharmacy-allergy",
    category: "hospital",
    level_hint: "N3",
    title: "Dược sĩ hỏi dị ứng và hướng dẫn uống thuốc",
    context: "Nguyễn mang đơn thuốc đến hiệu thuốc cạnh phòng khám.",
    goal: "Trả lời về dị ứng và hiểu cách uống thuốc.",
    characters: [
      { name: "薬剤師", role: "Dược sĩ" },
      { name: "グエン", role: "Bệnh nhân" },
    ],
    politeness: "polite",
    lines: [
      L("薬剤師", "{処方箋|しょほうせん}をお{預|あず}かりします。{薬|くすり}のアレルギーはありますか。", "Tôi xin nhận đơn thuốc. Anh có dị ứng thuốc không?"),
      L("グエン", "いいえ、{特|とく}にありません。", "Không, không có gì đặc biệt."),
      L("薬剤師", "{今|いま}、ほかに{飲|の}んでいる{薬|くすり}はありますか。", "Hiện anh có đang uống thuốc nào khác không?"),
      L("グエン", "ビタミン{剤|ざい}を{飲|の}んでいます。", "Tôi đang uống vitamin."),
      L("薬剤師", "それなら{問題|もんだい}ありません。こちらは{一日|いちにち}{三回|さんかい}、{食後|しょくご}に{一錠|いちじょう}ずつ{飲|の}んでください。", "Vậy thì không vấn đề. Thuốc này ngày 3 lần, sau ăn, mỗi lần 1 viên."),
      L("グエン", "{熱|ねつ}が{下|さ}がったら、やめてもいいですか。", "Hạ sốt rồi thì ngừng được không ạ?"),
      L("薬剤師", "こちらの{薬|くすり}は、{症状|しょうじょう}がよくなっても{最後|さいご}まで{飲|の}み{切|き}ってください。", "Thuốc này dù đỡ rồi vẫn phải uống hết."),
    ],
    vocab_notes: [
      { term: "処方箋", reading: "しょほうせん", meaning_vi: "đơn thuốc" },
      { term: "食後", reading: "しょくご", meaning_vi: "sau bữa ăn" },
      { term: "一錠", reading: "いちじょう", meaning_vi: "một viên thuốc" },
      { term: "飲み切る", reading: "のみきる", meaning_vi: "uống hết" },
    ],
    grammar_notes: [
      { pattern: "〜ずつ", note_vi: "Mỗi lần một lượng như nhau: 一錠ずつ." },
      { pattern: "〜ても", note_vi: "Dù ... vẫn: よくなっても (dù đã đỡ)." },
    ],
    alternatives: [
      { ja: "これまでに{薬|くすり}で{具合|ぐあい}が{悪|わる}くなったことはありますか。", vi: "Trước đây anh có bao giờ bị khó chịu do thuốc không?", nuance_vi: "Hỏi cụ thể hơn từ アレルギー, dễ trả lời." },
    ],
    other_situations: [
      { situation_vi: "Khai bị dị ứng trứng", ja: "{卵|たまご}のアレルギーがあります。", vi: "Tôi bị dị ứng trứng." },
    ],
    drills: [
      { prompt_vi: "Nói cách uống: ngày 2 lần sau ăn", model_ja: "{一日|いちにち}{二回|にかい}、{食後|しょくご}に{飲|の}んでください。", hint_vi: "Số lần trước, thời điểm sau." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{薬|くすり}のアレルギーはありますか。", npc_vi: "Anh có dị ứng thuốc không?",
        options: [
          O("いいえ、ありません。ただ、ビタミン{剤|ざい}を{飲|の}んでいます。", "Không có. Nhưng tôi đang uống vitamin.", "best", "Trả lời rõ và chủ động báo thuốc đang dùng.", null),
          O("たぶんないです。どうでもいいです。", "Chắc không. Sao cũng được.", "poor", "Thông tin dị ứng rất quan trọng, không nên trả lời qua loa.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-pharmacy-side-effect",
    category: "hospital",
    level_hint: "N3",
    title: "Hỏi về tác dụng phụ của thuốc",
    context: "Trần lo thuốc cảm gây buồn ngủ vì phải lái xe đi làm, nên hỏi dược sĩ.",
    goal: "Hỏi về tác dụng phụ, nêu hoàn cảnh của mình và nghe lời khuyên.",
    characters: [
      { name: "チャン", role: "Khách mua thuốc" },
      { name: "薬剤師", role: "Dược sĩ" },
    ],
    politeness: "polite",
    lines: [
      L("チャン", "すみません、この{薬|くすり}に{副作用|ふくさよう}はありますか。", "Xin lỗi, thuốc này có tác dụng phụ không ạ?"),
      L("薬剤師", "{人|ひと}によっては、{眠|ねむ}くなることがあります。", "Tùy người, có thể bị buồn ngủ."),
      L("チャン", "{毎朝|まいあさ}、{車|くるま}で{通勤|つうきん}しているんですが。", "Sáng nào tôi cũng lái xe đi làm."),
      L("薬剤師", "それでしたら、{服用中|ふくようちゅう}の{運転|うんてん}は{避|さ}けてください。", "Vậy thì trong lúc đang dùng thuốc xin đừng lái xe."),
      L("チャン", "{眠|ねむ}くなりにくい{薬|くすり}はありませんか。", "Có thuốc nào ít gây buồn ngủ không ạ?"),
      L("薬剤師", "お{医者|いしゃ}さんに{相談|そうだん}して、{変更|へんこう}できるか{確認|かくにん}してみましょうか。", "Để tôi hỏi bác sĩ xem có đổi được không nhé?"),
      L("チャン", "お{願|ねが}いします。ほかに{気|き}をつけることはありますか。", "Nhờ cô. Còn gì cần chú ý không ạ?"),
      L("薬剤師", "{発疹|ほっしん}などが{出|で}た{場合|ばあい}は、すぐに{飲|の}むのをやめてご{連絡|れんらく}ください。", "Nếu nổi mẩn hay tương tự, hãy ngừng uống ngay và liên lạc với chúng tôi."),
    ],
    vocab_notes: [
      { term: "副作用", reading: "ふくさよう", meaning_vi: "tác dụng phụ" },
      { term: "服用", reading: "ふくよう", meaning_vi: "uống thuốc, dùng thuốc" },
      { term: "通勤", reading: "つうきん", meaning_vi: "đi làm (đi lại đến chỗ làm)" },
      { term: "発疹", reading: "ほっしん", meaning_vi: "phát ban, nổi mẩn" },
    ],
    grammar_notes: [
      { pattern: "〜ことがあります", note_vi: "Có lúc xảy ra, không phải luôn luôn: 眠くなることがあります." },
      { pattern: "〜にくい", note_vi: "Khó, ít khi: 眠くなりにくい (ít gây buồn ngủ)." },
    ],
    alternatives: [
      { ja: "この{薬|くすり}を{飲|の}むと、{眠|ねむ}くなりますか。", vi: "Uống thuốc này có buồn ngủ không ạ?", nuance_vi: "Hỏi thẳng một triệu chứng cụ thể, câu đơn giản hơn." },
    ],
    other_situations: [
      { situation_vi: "Báo bị nổi mẩn sau khi uống", ja: "{薬|くすり}を{飲|の}んだあと、{体|からだ}がかゆくなりました。", vi: "Sau khi uống thuốc người tôi bị ngứa." },
    ],
    drills: [
      { prompt_vi: "Hỏi thuốc ít gây buồn ngủ", model_ja: "{眠|ねむ}くなりにくい{薬|くすり}はありませんか。", hint_vi: "眠くなる + にくい." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{眠|ねむ}くなることがあります。", npc_vi: "Thuốc có thể gây buồn ngủ.",
        options: [
          O("{仕事|しごと}で{運転|うんてん}するんですが、{大丈夫|だいじょうぶ}でしょうか。", "Công việc của tôi phải lái xe, có sao không ạ?", "best", "Nêu hoàn cảnh để dược sĩ tư vấn đúng.", null),
          O("じゃあ、{半分|はんぶん}だけ{飲|の}んでおきます。", "Vậy tôi uống nửa liều thôi.", "poor", "Tự ý đổi liều không an toàn; hãy hỏi dược sĩ hoặc bác sĩ.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-money-exchange",
    category: "shopping",
    level_hint: "N5",
    title: "Đổi tiền ở quầy ngân hàng",
    context: "Nguyễn có đô la Mỹ muốn đổi sang yên tại quầy ngân hàng. Tỷ giá trong bài là giả định.",
    goal: "Xin đổi tiền, hỏi tỷ giá và yêu cầu tờ tiền nhỏ.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "行員", role: "Nhân viên quầy" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、ドルを{円|えん}に{換|か}えたいです。", "Xin lỗi, tôi muốn đổi đô la sang yên."),
      L("行員", "はい。おいくらですか。", "Vâng. Anh đổi bao nhiêu ạ?"),
      L("グエン", "{百|ひゃく}ドルです。{今日|きょう}のレートはいくらですか。", "100 đô. Tỷ giá hôm nay bao nhiêu ạ?"),
      L("行員", "{一|いち}ドル{百五十円|ひゃくごじゅうえん}です。{手数料|てすうりょう}は{別|べつ}にかかります。", "1 đô là 150 yên. Phí tính riêng."),
      L("グエン", "わかりました。お{願|ねが}いします。", "Tôi hiểu rồi. Nhờ chị."),
      L("行員", "パスポートを{見|み}せてください。", "Anh cho tôi xem hộ chiếu."),
      L("グエン", "はい。{千円札|せんえんさつ}も{入|い}れてもらえますか。", "Vâng. Chị đưa kèm cả tờ 1000 yên được không?"),
      L("行員", "かしこまりました。", "Vâng ạ."),
    ],
    vocab_notes: [
      { term: "両替", reading: "りょうがえ", meaning_vi: "đổi tiền" },
      { term: "手数料", reading: "てすうりょう", meaning_vi: "phí dịch vụ" },
      { term: "千円札", reading: "せんえんさつ", meaning_vi: "tờ 1000 yên" },
      { term: "換える", reading: "かえる", meaning_vi: "đổi (tiền)" },
    ],
    grammar_notes: [
      { pattern: "〜を〜に換えたいです", note_vi: "Muốn đổi A thành B." },
      { pattern: "〜てもらえますか", note_vi: "Nhờ người khác làm giúp một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{両替|りょうがえ}をお{願|ねが}いします。", vi: "Cho tôi đổi tiền ạ.", nuance_vi: "Ngắn gọn, dùng được ngay ở quầy." },
    ],
    other_situations: [
      { situation_vi: "Đổi tờ lớn thành tiền nhỏ", ja: "{一万円札|いちまんえんさつ}を{細|こま}かくしてください。", vi: "Đổi giúp tờ 10.000 yên thành tiền nhỏ." },
    ],
    drills: [
      { prompt_vi: "Hỏi tỷ giá hôm nay", model_ja: "{今日|きょう}のレートはいくらですか。", hint_vi: "Hỏi giá bằng いくら." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "おいくらですか。", npc_vi: "Anh đổi bao nhiêu ạ?",
        options: [
          O("{百|ひゃく}ドル、お{願|ねが}いします。", "Cho tôi đổi 100 đô.", "best", "Nói rõ số tiền và đơn vị.", null),
          O("{全部|ぜんぶ}。{早|はや}くして。", "Hết. Nhanh lên.", "poor", "Không rõ số tiền và giọng ra lệnh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "life-utility-bill",
    category: "shopping",
    level_hint: "N4",
    title: "Nộp hóa đơn điện nước tại quầy",
    context: "Nguyễn nhận phiếu tiền điện và tiền nước, đến quầy ngân hàng hỏi cách nộp.",
    goal: "Hỏi cách nộp hóa đơn, hạn nộp và cách trừ tự động.",
    characters: [
      { name: "グエン", role: "Khách" },
      { name: "行員", role: "Nhân viên quầy" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "すみません、この{電気代|でんきだい}と{水道代|すいどうだい}はここで{払|はら}えますか。", "Xin lỗi, tiền điện và tiền nước này nộp ở đây được không ạ?"),
      L("行員", "{用紙|ようし}を{拝見|はいけん}します。はい、こちらで{承|うけたまわ}れます。", "Tôi xin xem phiếu. Vâng, nộp ở đây được ạ."),
      L("グエン", "{支払期限|しはらいきげん}はいつまでですか。", "Hạn nộp đến khi nào ạ?"),
      L("行員", "こちらに{書|か}いてある{日|ひ}までです。{期限|きげん}を{過|す}ぎると、コンビニで{使|つか}えないこともあります。", "Đến ngày ghi ở đây. Quá hạn thì có khi không nộp được ở cửa hàng tiện lợi."),
      L("グエン", "{毎月|まいつき}{来|く}るのは{大変|たいへん}なんですが、ほかの{方法|ほうほう}はありますか。", "Tháng nào cũng đến thì vất vả quá, có cách nào khác không ạ?"),
      L("行員", "{口座|こうざ}{振替|ふりかえ}にすれば、{自動的|じどうてき}に{引|ひ}き{落|お}とされますよ。", "Nếu đăng ký trích nợ tự động thì tiền sẽ tự trừ từ tài khoản."),
      L("グエン", "それは{便利|べんり}ですね。{申|もう}し{込|こ}み{用紙|ようし}をもらえますか。", "Tiện thật. Cho tôi xin đơn đăng ký được không?"),
    ],
    vocab_notes: [
      { term: "電気代", reading: "でんきだい", meaning_vi: "tiền điện" },
      { term: "支払期限", reading: "しはらいきげん", meaning_vi: "hạn thanh toán" },
      { term: "口座振替", reading: "こうざふりかえ", meaning_vi: "trích nợ tự động từ tài khoản" },
      { term: "引き落とす", reading: "ひきおとす", meaning_vi: "trừ tiền từ tài khoản" },
    ],
    grammar_notes: [
      { pattern: "〜ば", note_vi: "Điều kiện: 口座振替にすれば (nếu chuyển sang trích tự động)." },
      { pattern: "〜ないこともあります", note_vi: "Cũng có trường hợp không...; nói khả năng một cách dè dặt." },
    ],
    alternatives: [
      { ja: "この{請求書|せいきゅうしょ}の{支払|しはら}いをお{願|ねが}いできますか。", vi: "Tôi nhờ nộp phiếu thanh toán này được không ạ?", nuance_vi: "Cách nhờ chung cho mọi loại phiếu thu." },
    ],
    other_situations: [
      { situation_vi: "Làm mất phiếu nộp tiền", ja: "{払込用紙|はらいこみようし}をなくしてしまったんですが、どうすればいいですか。", vi: "Tôi làm mất phiếu nộp tiền rồi, phải làm sao ạ?" },
    ],
    drills: [
      { prompt_vi: "Hỏi có nộp ở đây được không", model_ja: "これはここで{払|はら}えますか。", hint_vi: "Thể khả năng 払える." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{口座|こうざ}{振替|ふりかえ}にしませんか。", npc_vi: "Anh có muốn chuyển sang trích tự động không?",
        options: [
          O("{便利|べんり}そうですね。{詳|くわ}しく{教|おし}えてください。", "Nghe tiện đấy. Chị chỉ cho tôi kỹ hơn nhé.", "best", "Tỏ ý quan tâm và hỏi thêm trước khi quyết định.", null),
          O("うるさいです。", "Phiền quá.", "poor", "Rất thất lễ; muốn từ chối thì nói 今回は大丈夫です.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
