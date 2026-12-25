// Lô hội thoại 5 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch5 = [
  {
    key: "tel-transfer-person",
    category: "phone",
    level_hint: "N3",
    title: "Chuyển cuộc gọi đến người phụ trách",
    context: "Khách hàng Kobayashi gọi đến ナカシマ để hỏi về thời gian giao hàng. Nguyễn nghe máy nhưng người phụ trách là anh Sato.",
    goal: "Xác nhận người gọi, nói sẽ chuyển máy và báo lại cho người phụ trách trước khi nối.",
    characters: [
      { name: "グエン", role: "Nhân viên nghe máy" },
      { name: "小林", role: "Khách hàng" },
      { name: "佐藤", role: "Người phụ trách" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "お{電話|でんわ}ありがとうございます。ナカシマでございます。", "Cảm ơn quý khách đã gọi điện. Đây là ナカシマ ạ."),
      L("小林", "みどり{工業|こうぎょう}の{小林|こばやし}と{申|もう}します。{納期|のうき}の{件|けん}でお{伺|うかが}いしたいのですが。", "Tôi là Kobayashi của Midori Kogyo. Tôi muốn hỏi về thời hạn giao hàng."),
      L("グエン", "{納期|のうき}の{件|けん}ですね。{担当|たんとう}の{佐藤|さとう}におつなぎいたします。", "Về thời hạn giao hàng ạ. Tôi xin chuyển máy cho anh Sato phụ trách."),
      L("グエン", "{少々|しょうしょう}お{待|ま}ちくださいませ。", "Xin quý khách vui lòng đợi một chút."),
      L("グエン", "{佐藤|さとう}さん、みどり{工業|こうぎょう}の{小林|こばやし}{様|さま}から、{納期|のうき}についてお{電話|でんわ}です。", "Anh Sato, có điện thoại của anh Kobayashi bên Midori Kogyo về thời hạn giao hàng."),
      L("佐藤", "わかりました。{回|まわ}してください。", "Được rồi. Chuyển sang cho tôi nhé."),
      L("佐藤", "お{電話|でんわ}{代|か}わりました。{佐藤|さとう}でございます。", "Tôi đã tiếp máy. Tôi là Sato ạ."),
    ],
    vocab_notes: [
      { term: "担当", reading: "たんとう", meaning_vi: "người phụ trách" },
      { term: "納期", reading: "のうき", meaning_vi: "thời hạn giao hàng" },
      { term: "取り次ぐ", reading: "とりつぐ", meaning_vi: "chuyển máy, chuyển lời" },
      { term: "少々", reading: "しょうしょう", meaning_vi: "một chút (trang trọng)" },
    ],
    grammar_notes: [
      { pattern: "お／ご〜いたします", note_vi: "Khiêm nhường ngữ cho hành động của mình hướng đến khách, ví dụ おつなぎいたします." },
      { pattern: "お電話代わりました", note_vi: "Câu cố định khi người được chuyển máy bắt đầu nói." },
    ],
    alternatives: [
      { ja: "{担当者|たんとうしゃ}に{代|か}わりますので、このままお{待|ま}ちいただけますでしょうか。", vi: "Tôi sẽ chuyển cho người phụ trách, quý khách vui lòng giữ máy được không ạ?", nuance_vi: "Giải thích rõ việc sắp làm, khách yên tâm giữ máy." },
    ],
    other_situations: [
      { situation_vi: "Chưa biết ai phụ trách", ja: "{確認|かくにん}いたしますので、ご{用件|ようけん}をもう{少|すこ}し{詳|くわ}しくお{聞|き}かせいただけますか。", vi: "Để tôi kiểm tra, quý khách cho tôi biết rõ hơn về nội dung được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói sẽ chuyển máy cho người phụ trách", model_ja: "{担当|たんとう}の{者|もの}におつなぎいたします。{少々|しょうしょう}お{待|ま}ちください。", hint_vi: "Dùng おつなぎいたします rồi xin khách đợi." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{納期|のうき}の{件|けん}でお{伺|うかが}いしたいのですが。", npc_vi: "Tôi muốn hỏi về thời hạn giao hàng.",
        options: [
          O("かしこまりました。{担当|たんとう}の{佐藤|さとう}におつなぎいたします。", "Vâng ạ. Tôi xin chuyển máy cho anh Sato phụ trách.", "best", "Nhận yêu cầu, gọi người nội bộ không kèm さん và báo rõ sẽ chuyển máy."),
          O("{佐藤|さとう}さんに{聞|き}いてください。", "Anh đi hỏi anh Sato đi.", "poor", "Đẩy việc cho khách và dùng さん cho người công ty mình khi nói với khách là không phù hợp."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "tel-busy-hold",
    category: "phone",
    level_hint: "N3",
    title: "Người cần gặp đang bận máy",
    context: "Khách gọi đến ナカシマ muốn gặp trưởng phòng Yamada, nhưng ông đang nói chuyện ở máy khác.",
    goal: "Báo người được hỏi đang bận, hỏi khách muốn chờ hay muốn được gọi lại.",
    characters: [
      { name: "グエン", role: "Nhân viên nghe máy" },
      { name: "高橋", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("高橋", "{北川|きたがわ}{物産|ぶっさん}の{高橋|たかはし}ですが、{山田|やまだ}{部長|ぶちょう}はいらっしゃいますか。", "Tôi là Takahashi của Kitagawa Bussan, trưởng phòng Yamada có ở đó không ạ?"),
      L("グエン", "{申|もう}し{訳|わけ}ございません。{山田|やまだ}はただいま{別|べつ}の{電話|でんわ}に{出|で}ております。", "Thành thật xin lỗi. Yamada hiện đang nói chuyện ở máy khác."),
      L("グエン", "このままお{待|ま}ちになりますか。それとも、こちらからおかけ{直|なお}しいたしましょうか。", "Quý khách giữ máy chờ, hay chúng tôi gọi lại ạ?"),
      L("高橋", "どのくらいかかりそうですか。", "Khoảng bao lâu nữa vậy?"),
      L("グエン", "{5分|ごふん}ほどで{終|お}わるかと{存|ぞん}じます。", "Tôi nghĩ khoảng 5 phút nữa là xong ạ."),
      L("高橋", "では、{折|お}り{返|かえ}しをお{願|ねが}いできますか。", "Vậy nhờ gọi lại cho tôi được không?"),
      L("グエン", "かしこまりました。{念|ねん}のため、お{電話番号|でんわばんごう}をお{願|ねが}いいたします。", "Vâng ạ. Để chắc chắn, xin quý khách cho số điện thoại."),
    ],
    vocab_notes: [
      { term: "折り返し", reading: "おりかえし", meaning_vi: "gọi lại (hồi âm)" },
      { term: "ただいま", reading: "ただいま", meaning_vi: "hiện giờ (trang trọng)" },
      { term: "掛け直す", reading: "かけなおす", meaning_vi: "gọi lại" },
      { term: "存じます", reading: "ぞんじます", meaning_vi: "nghĩ, biết (khiêm nhường)" },
    ],
    grammar_notes: [
      { pattern: "〜ております", note_vi: "Khiêm nhường của 〜ています, dùng khi nói về người công ty mình với khách." },
      { pattern: "〜ましょうか", note_vi: "Đề nghị tự mình làm giúp người nghe." },
    ],
    alternatives: [
      { ja: "{終|お}わり{次第|しだい}、こちらからお{電話|でんわ}を{差|さ}し{上|あ}げてもよろしいでしょうか。", vi: "Ngay khi xong, chúng tôi gọi lại cho quý khách được không ạ?", nuance_vi: "Trang trọng hơn, chủ động nhận gọi lại." },
    ],
    other_situations: [
      { situation_vi: "Người cần gặp đang họp", ja: "{山田|やまだ}はただいま{会議中|かいぎちゅう}でございます。{3時|さんじ}ごろ{戻|もど}る{予定|よてい}です。", vi: "Yamada hiện đang họp. Dự kiến khoảng 3 giờ sẽ quay lại." },
    ],
    drills: [
      { prompt_vi: "Hỏi khách muốn chờ hay gọi lại", model_ja: "このままお{待|ま}ちになりますか。それとも、おかけ{直|なお}しいたしましょうか。", hint_vi: "Đưa hai lựa chọn, nối bằng それとも." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{山田|やまだ}{部長|ぶちょう}はいらっしゃいますか。", npc_vi: "Trưởng phòng Yamada có ở đó không?",
        options: [
          O("{申|もう}し{訳|わけ}ございません。{山田|やまだ}はただいま{電話中|でんわちゅう}でございます。", "Thành thật xin lỗi. Yamada hiện đang nghe điện thoại.", "best", "Xin lỗi, gọi người công ty mình không kèm chức danh và nêu tình trạng."),
          O("{山田|やまだ}{部長|ぶちょう}は{今|いま}{忙|いそが}しいです。", "Trưởng phòng Yamada giờ bận lắm.", "poor", "Kèm chức danh cho người công ty mình khi nói với khách và không đề xuất cách xử lý."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "tel-message-take",
    category: "phone",
    level_hint: "N4",
    title: "Ghi lời nhắn khi người cần gặp vắng mặt",
    context: "Chị Suzuki đã ra ngoài. Đối tác Ito gọi đến và muốn nhắn lại.",
    goal: "Báo người cần gặp vắng mặt, đề nghị nhận lời nhắn và ghi lại thông tin.",
    characters: [
      { name: "グエン", role: "Nhân viên nghe máy" },
      { name: "伊藤", role: "Đối tác" },
    ],
    politeness: "keigo",
    lines: [
      L("伊藤", "{伊藤|いとう}と{申|もう}しますが、{鈴木|すずき}さんをお{願|ねが}いします。", "Tôi là Ito, cho tôi gặp chị Suzuki."),
      L("グエン", "あいにく、{鈴木|すずき}は{外出|がいしゅつ}しております。", "Rất tiếc, Suzuki đã ra ngoài rồi ạ."),
      L("伊藤", "そうですか。{何時|なんじ}ごろ{戻|もど}りますか。", "Vậy à. Khoảng mấy giờ chị ấy về?"),
      L("グエン", "{4時|よじ}ごろの{予定|よてい}です。よろしければ、{伝言|でんごん}を{承|うけたまわ}ります。", "Dự kiến khoảng 4 giờ ạ. Nếu được, tôi xin nhận lời nhắn."),
      L("伊藤", "では、{明日|あした}の{見積|みつも}りの{件|けん}でお{電話|でんわ}がほしい、とお{伝|つた}えください。", "Vậy nhờ nhắn là tôi muốn chị ấy gọi lại về bản báo giá ngày mai."),
      L("グエン", "かしこまりました。{私|わたくし}、グエンが{承|うけたまわ}りました。", "Vâng ạ. Tôi là Nguyễn, xin ghi nhận."),
    ],
    vocab_notes: [
      { term: "あいにく", reading: "あいにく", meaning_vi: "đáng tiếc, không may" },
      { term: "伝言", reading: "でんごん", meaning_vi: "lời nhắn" },
      { term: "承る", reading: "うけたまわる", meaning_vi: "tiếp nhận, nghe (khiêm nhường)" },
      { term: "見積もり", reading: "みつもり", meaning_vi: "báo giá, ước tính" },
    ],
    grammar_notes: [
      { pattern: "よろしければ、〜", note_vi: "Mở lời đề nghị một cách nhẹ nhàng." },
      { pattern: "お〜ください（お伝えください）", note_vi: "Nhờ người khác làm việc gì một cách lịch sự." },
    ],
    alternatives: [
      { ja: "{戻|もど}りましたら、こちらからご{連絡|れんらく}するように{申|もう}し{伝|つた}えます。", vi: "Khi chị ấy về, tôi sẽ nhắn chị ấy liên lạc lại.", nuance_vi: "申し伝えます là khiêm nhường khi chuyển lời cho người công ty mình." },
    ],
    other_situations: [
      { situation_vi: "Người cần gặp nghỉ cả ngày", ja: "{鈴木|すずき}は{本日|ほんじつ}お{休|やす}みをいただいております。", vi: "Hôm nay Suzuki xin nghỉ ạ." },
    ],
    drills: [
      { prompt_vi: "Đề nghị nhận lời nhắn", model_ja: "よろしければ、ご{伝言|でんごん}を{承|うけたまわ}ります。", hint_vi: "Dùng 承ります." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{鈴木|すずき}さんをお{願|ねが}いします。", npc_vi: "Cho tôi gặp chị Suzuki.",
        options: [
          O("あいにく{外出|がいしゅつ}しております。ご{伝言|でんごん}を{承|うけたまわ}りましょうか。", "Rất tiếc chị ấy ra ngoài rồi. Tôi nhận lời nhắn nhé?", "best", "Báo tình trạng và chủ động đề nghị nhận lời nhắn."),
          O("いません。また{電話|でんわ}してください。", "Không có ở đây. Gọi lại sau đi.", "poor", "Cụt lủn và bắt người gọi tự xoay xở."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "tel-message-repeat",
    category: "phone",
    level_hint: "N3",
    title: "Nhắc lại lời nhắn để xác nhận",
    context: "Nguyễn đã nghe lời nhắn của đối tác Watanabe về việc đổi ngày giao hàng và cần đọc lại cho chính xác.",
    goal: "Nhắc lại nội dung, ngày giờ và số điện thoại để xác nhận không nghe nhầm.",
    characters: [
      { name: "グエン", role: "Nhân viên nghe máy" },
      { name: "渡辺", role: "Đối tác" },
    ],
    politeness: "keigo",
    lines: [
      L("渡辺", "{納品日|のうひんび}を{10日|とおか}から{12日|じゅうににち}に{変更|へんこう}したい、とお{伝|つた}えください。", "Nhờ nhắn giúp là tôi muốn đổi ngày giao từ mùng 10 sang ngày 12."),
      L("グエン", "かしこまりました。{復唱|ふくしょう}させていただきます。", "Vâng ạ. Tôi xin phép nhắc lại."),
      L("グエン", "{納品日|のうひんび}を{10日|とおか}から{12日|じゅうににち}に{変更|へんこう}、ということでよろしいでしょうか。", "Đổi ngày giao từ mùng 10 sang ngày 12, đúng không ạ?"),
      L("渡辺", "はい、そうです。", "Vâng, đúng vậy."),
      L("グエン", "お{電話番号|でんわばんごう}は{090|ぜろきゅうぜろ}の{1234|いちにさんよん}の{5678|ごろくななはち}でお{間違|まちが}いないでしょうか。", "Số điện thoại của anh là 090-1234-5678, không sai chứ ạ?"),
      L("渡辺", "はい、{間違|まちが}いありません。", "Vâng, không sai."),
      L("グエン", "それでは、{佐藤|さとう}に{申|もう}し{伝|つた}えます。", "Vậy tôi sẽ chuyển lời cho Sato."),
    ],
    vocab_notes: [
      { term: "復唱", reading: "ふくしょう", meaning_vi: "nhắc lại để xác nhận" },
      { term: "納品日", reading: "のうひんび", meaning_vi: "ngày giao hàng" },
      { term: "変更", reading: "へんこう", meaning_vi: "thay đổi" },
      { term: "申し伝える", reading: "もうしつたえる", meaning_vi: "chuyển lời (khiêm nhường)" },
    ],
    grammar_notes: [
      { pattern: "〜させていただきます", note_vi: "Xin phép làm một việc, lịch sự và khiêm nhường." },
      { pattern: "〜ということでよろしいでしょうか", note_vi: "Tóm lại nội dung để người nghe xác nhận." },
    ],
    alternatives: [
      { ja: "{念|ねん}のため、もう{一度|いちど}{確認|かくにん}させてください。", vi: "Để chắc chắn, cho tôi xác nhận lại một lần nữa.", nuance_vi: "Ngắn gọn hơn, vẫn lịch sự." },
    ],
    other_situations: [
      { situation_vi: "Không nghe rõ tên người gọi", ja: "{恐|おそ}れ{入|い}りますが、お{名前|なまえ}をもう{一度|いちど}お{聞|き}かせいただけますか。", vi: "Xin lỗi, anh cho tôi nghe lại tên được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Mở đầu việc nhắc lại lời nhắn", model_ja: "{復唱|ふくしょう}させていただきます。", hint_vi: "Dùng させていただきます." },
      { prompt_vi: "Xác nhận ngày đã đổi", model_ja: "{12日|じゅうににち}に{変更|へんこう}ということでよろしいでしょうか。", hint_vi: "Kết thúc bằng よろしいでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{納品日|のうひんび}の{変更|へんこう}をお{伝|つた}えください。", npc_vi: "Nhờ nhắn về việc đổi ngày giao hàng.",
        options: [
          O("かしこまりました。{念|ねん}のため、{復唱|ふくしょう}させていただきます。", "Vâng ạ. Để chắc chắn, tôi xin nhắc lại.", "best", "Nhắc lại giúp tránh nhầm ngày, rất cần với số liệu."),
          O("はいはい、わかりました。", "Rồi rồi, hiểu rồi.", "poor", "はいはい nghe hời hợt và không xác nhận lại nội dung."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "tel-wrong-incoming",
    category: "phone",
    level_hint: "N5",
    title: "Nhận cuộc gọi nhầm số",
    context: "Một người gọi đến ナカシマ nhưng muốn gặp công ty khác.",
    goal: "Lịch sự báo người gọi đã nhầm số và nêu tên công ty mình.",
    characters: [
      { name: "グエン", role: "Nhân viên nghe máy" },
      { name: "相手", role: "Người gọi nhầm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "はい、ナカシマです。", "Vâng, ナカシマ xin nghe."),
      L("相手", "あの、さくら{病院|びょういん}ですか。", "À, đây có phải bệnh viện Sakura không ạ?"),
      L("グエン", "いいえ、{違|ちが}います。こちらはナカシマという{会社|かいしゃ}です。", "Không ạ, không phải. Đây là công ty ナカシマ."),
      L("相手", "えっ、すみません。{番号|ばんごう}を{間違|まちが}えました。", "Ơ, xin lỗi. Tôi bấm nhầm số."),
      L("グエン", "いいえ、{大丈夫|だいじょうぶ}ですよ。", "Không sao đâu ạ."),
      L("相手", "{失礼|しつれい}しました。", "Xin thất lễ."),
      L("グエン", "{失礼|しつれい}します。", "Chào anh/chị ạ."),
    ],
    vocab_notes: [
      { term: "番号", reading: "ばんごう", meaning_vi: "số" },
      { term: "間違える", reading: "まちがえる", meaning_vi: "nhầm, làm sai" },
      { term: "違います", reading: "ちがいます", meaning_vi: "không phải, sai" },
      { term: "病院", reading: "びょういん", meaning_vi: "bệnh viện" },
    ],
    grammar_notes: [
      { pattern: "〜という〜", note_vi: "Giới thiệu tên gọi của một thứ mà người nghe có thể chưa biết." },
      { pattern: "〜ました（過去形の謝罪）", note_vi: "失礼しました dùng để xin lỗi về việc vừa xảy ra." },
    ],
    alternatives: [
      { ja: "{恐|おそ}れ{入|い}りますが、おかけ{間違|まちが}いではないでしょうか。", vi: "Xin lỗi, có lẽ quý khách gọi nhầm số chăng ạ?", nuance_vi: "Trang trọng và nói vòng, tránh khẳng định người kia sai." },
    ],
    other_situations: [
      { situation_vi: "Công ty không có người được hỏi", ja: "こちらには、そのような{名前|なまえ}の{者|もの}はおりませんが。", vi: "Ở đây chúng tôi không có ai tên như vậy ạ." },
    ],
    drills: [
      { prompt_vi: "Báo người gọi đã nhầm", model_ja: "いいえ、{違|ちが}います。こちらはナカシマです。", hint_vi: "Phủ nhận rồi nêu tên công ty." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "さくら{病院|びょういん}ですか。", npc_vi: "Đây có phải bệnh viện Sakura không?",
        options: [
          O("いいえ、こちらはナカシマです。{番号|ばんごう}をご{確認|かくにん}いただけますか。", "Không ạ, đây là ナカシマ. Anh/chị kiểm tra lại số được không ạ?", "best", "Nêu rõ tên công ty và gợi ý kiểm tra số, người gọi không bị lúng túng."),
          O("{違|ちが}うよ。", "Nhầm rồi.", "poor", "Thể thông thường với người lạ nghe gắt, ảnh hưởng hình ảnh công ty."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "tel-wrong-outgoing",
    category: "phone",
    level_hint: "N4",
    title: "Gọi nhầm công ty và hỏi lại số",
    context: "Nguyễn định gọi công ty Aozora Unso nhưng người nghe máy lại là công ty khác.",
    goal: "Xin lỗi vì gọi nhầm, đọc lại số đã gọi để kiểm tra.",
    characters: [
      { name: "グエン", role: "Người gọi" },
      { name: "社員", role: "Nhân viên công ty khác" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "お{世話|せわ}になっております。あおぞら{運送|うんそう}さんでしょうか。", "Xin chào ạ. Có phải Aozora Unso không ạ?"),
      L("社員", "いいえ、こちらは{山本|やまもと}{商店|しょうてん}ですが。", "Không, đây là cửa hàng Yamamoto."),
      L("グエン", "{申|もう}し{訳|わけ}ありません。{念|ねん}のため、そちらの{番号|ばんごう}を{確認|かくにん}してもよろしいですか。", "Xin lỗi ạ. Để chắc chắn, tôi kiểm tra lại số bên đó được không?"),
      L("グエン", "{03|ぜろさん}の{1111|いちいちいちいち}の{2222|ににににに}ではありませんか。", "Có phải là 03-1111-2222 không ạ?"),
      L("社員", "いえ、{最後|さいご}は{2223|にににさん}ですよ。", "Không, số cuối là 2223 đấy."),
      L("グエン", "そうでしたか。こちらの{押|お}し{間違|まちが}いです。{大変|たいへん}{失礼|しつれい}いたしました。", "Ra là vậy. Là do tôi bấm nhầm. Thành thật xin lỗi."),
      L("社員", "いえいえ、お{気|き}になさらず。", "Không sao, đừng bận tâm."),
    ],
    vocab_notes: [
      { term: "運送", reading: "うんそう", meaning_vi: "vận chuyển" },
      { term: "押し間違い", reading: "おしまちがい", meaning_vi: "bấm nhầm" },
      { term: "商店", reading: "しょうてん", meaning_vi: "cửa hàng, hiệu buôn" },
      { term: "お気になさらず", reading: "おきになさらず", meaning_vi: "xin đừng bận tâm" },
    ],
    grammar_notes: [
      { pattern: "〜てもよろしいですか", note_vi: "Xin phép làm việc gì một cách lịch sự." },
      { pattern: "〜ではありませんか", note_vi: "Hỏi để xác nhận điều mình đang nghĩ." },
    ],
    alternatives: [
      { ja: "{番号|ばんごう}を{間違|まちが}えてしまったようです。{申|もう}し{訳|わけ}ございません。", vi: "Hình như tôi gọi nhầm số mất rồi. Thành thật xin lỗi.", nuance_vi: "Dùng khi không cần hỏi lại số, xin lỗi rồi kết thúc." },
    ],
    other_situations: [
      { situation_vi: "Hỏi lại số đúng của người quen", ja: "すみません、{佐藤|さとう}さんの{新|あたら}しい{番号|ばんごう}を{教|おし}えてもらえますか。", vi: "Xin lỗi, anh cho tôi số mới của anh Sato được không?" },
    ],
    drills: [
      { prompt_vi: "Xin lỗi vì bấm nhầm", model_ja: "{押|お}し{間違|まちが}いです。{大変|たいへん}{失礼|しつれい}いたしました。", hint_vi: "Nhận lỗi về phía mình." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "こちらは{山本|やまもと}{商店|しょうてん}ですが。", npc_vi: "Đây là cửa hàng Yamamoto.",
        options: [
          O("{大変|たいへん}{失礼|しつれい}いたしました。{番号|ばんごう}を{確認|かくにん}いたします。", "Thành thật xin lỗi. Tôi sẽ kiểm tra lại số.", "best", "Xin lỗi ngay và cho biết sẽ kiểm tra."),
          O("えっ、おかしいですね。{本当|ほんとう}ですか。", "Ơ, lạ nhỉ. Thật không đấy?", "poor", "Tỏ ra nghi ngờ người nghe, trong khi lỗi là ở người gọi."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-late-reply-apology",
    category: "email",
    level_hint: "N2",
    title: "Viết email xin lỗi vì trả lời muộn",
    context: "Nguyễn đi công tác nên ba ngày chưa trả lời email của khách. Cô nhờ trưởng nhóm Tanaka xem bản nháp.",
    goal: "Xin lỗi vì phản hồi chậm, nêu lý do ngắn gọn và trả lời ngay nội dung được hỏi.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "mixed",
    lines: [
      L("グエン", "{田中|たなか}さん、{返信|へんしん}が{遅|おく}れたお{詫|わ}びのメールを{見|み}ていただけますか。", "Anh Tanaka, anh xem giúp em email xin lỗi vì trả lời muộn được không ạ?"),
      L("田中", "いいよ。{読|よ}んでみて。", "Được. Em đọc thử xem."),
      L("グエン", "「ご{返信|へんしん}が{遅|おそ}くなり、{誠|まこと}に{申|もう}し{訳|わけ}ございません。」", "\"Tôi thành thật xin lỗi vì đã phản hồi muộn.\""),
      L("グエン", "「{出張|しゅっちょう}で{確認|かくにん}が{行|い}き{届|とど}かず、ご{迷惑|めいわく}をおかけいたしました。」", "\"Do đi công tác nên tôi kiểm tra không chu đáo, đã làm phiền quý vị.\""),
      L("田中", "{理由|りゆう}は{短|みじか}くていいね。その{後|あと}に、{質問|しつもん}の{答|こた}えをすぐ{書|か}こう。", "Lý do ngắn thế là tốt. Sau đó viết luôn câu trả lời cho câu hỏi nhé."),
      L("グエン", "はい。「お{問|と}い{合|あ}わせの{件|けん}につきまして、{下記|かき}のとおり{回答|かいとう}いたします。」と{続|つづ}けます。", "Vâng. Em sẽ viết tiếp \"Về nội dung quý vị hỏi, chúng tôi xin trả lời như dưới đây.\""),
      L("田中", "うん、それで{送|おく}っていいよ。", "Ừ, vậy là gửi được rồi."),
    ],
    vocab_notes: [
      { term: "お詫び", reading: "おわび", meaning_vi: "lời xin lỗi" },
      { term: "誠に", reading: "まことに", meaning_vi: "thành thật, thực sự" },
      { term: "行き届く", reading: "いきとどく", meaning_vi: "chu đáo, đầy đủ" },
      { term: "下記のとおり", reading: "かきのとおり", meaning_vi: "như nội dung dưới đây" },
    ],
    grammar_notes: [
      { pattern: "〜につきまして", note_vi: "Trang trọng của 〜について, dùng trong văn viết công việc." },
      { pattern: "〜ず（行き届かず）", note_vi: "Thể phủ định văn viết, tương đương 〜なくて." },
    ],
    alternatives: [
      { ja: "お{返事|へんじ}が{遅|おく}れまして、{大変|たいへん}{失礼|しつれい}いたしました。", vi: "Tôi rất thất lễ vì đã trả lời chậm.", nuance_vi: "Ngắn hơn, hợp với đối tác đã quen." },
    ],
    other_situations: [
      { situation_vi: "Báo đã nhận email, sẽ trả lời sau", ja: "メールを{拝受|はいじゅ}いたしました。{明日|あす}までに{改|あらた}めてご{連絡|れんらく}いたします。", vi: "Tôi đã nhận được email. Tôi sẽ liên lạc lại trước ngày mai." },
    ],
    drills: [
      { prompt_vi: "Câu xin lỗi vì trả lời muộn trong email", model_ja: "ご{返信|へんしん}が{遅|おそ}くなり、{申|もう}し{訳|わけ}ございません。", hint_vi: "Dùng 遅くなり để nối nguyên nhân." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{返信|へんしん}のメールは、どう{書|か}き{始|はじ}める？", npc_vi: "Email trả lời thì em mở đầu thế nào?",
        options: [
          O("まず、{返信|へんしん}が{遅|おく}れたことをお{詫|わ}びします。", "Trước tiên em xin lỗi vì trả lời muộn ạ.", "best", "Xin lỗi ngay đầu email rồi mới vào nội dung."),
          O("{忙|いそが}しかったので、{仕方|しかた}がないと{書|か}きます。", "Em sẽ viết là vì bận nên đành chịu.", "poor", "Biện minh thay vì xin lỗi, khách dễ khó chịu."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-forgotten-talk",
    category: "email",
    level_hint: "N4",
    title: "Nói chuyện về email bị quên",
    context: "Yamada hỏi Nguyễn về email gửi từ thứ hai mà chưa được trả lời.",
    goal: "Thừa nhận đã bỏ sót email, xin lỗi và hẹn thời điểm trả lời.",
    characters: [
      { name: "山田", role: "Cấp trên" },
      { name: "グエン", role: "Nhân viên" },
    ],
    politeness: "mixed",
    lines: [
      L("山田", "グエンさん、{月曜日|げつようび}に{送|おく}ったメール、{見|み}てくれた？", "Nguyễn, em đã xem email anh gửi hôm thứ hai chưa?"),
      L("グエン", "えっ、{月曜日|げつようび}ですか。{少々|しょうしょう}お{待|ま}ちください。", "Dạ, thứ hai ạ? Anh đợi em một chút."),
      L("グエン", "あ、ありました。すみません、{見落|みお}としていました。", "A, có rồi. Em xin lỗi, em đã bỏ sót."),
      L("山田", "{今日中|きょうじゅう}に{返事|へんじ}がほしいんだけど、できそう？", "Anh cần trả lời trong hôm nay, em làm được không?"),
      L("グエン", "はい、{3時|さんじ}までにお{返事|へんじ}します。", "Vâng, em sẽ trả lời trước 3 giờ ạ."),
      L("山田", "よろしくね。", "Nhờ em nhé."),
      L("グエン", "これからは、{朝|あさ}と{夕方|ゆうがた}にメールを{確認|かくにん}するようにします。", "Từ nay em sẽ kiểm tra email vào buổi sáng và chiều."),
    ],
    vocab_notes: [
      { term: "見落とす", reading: "みおとす", meaning_vi: "bỏ sót, không để ý" },
      { term: "今日中", reading: "きょうじゅう", meaning_vi: "trong hôm nay" },
      { term: "返事", reading: "へんじ", meaning_vi: "câu trả lời" },
    ],
    grammar_notes: [
      { pattern: "〜までに", note_vi: "Chỉ hạn chót phải hoàn thành, khác với まで (kéo dài đến)." },
      { pattern: "〜ようにします", note_vi: "Nói sẽ cố gắng duy trì một thói quen." },
    ],
    alternatives: [
      { ja: "{確認|かくにん}が{漏|も}れておりました。{申|もう}し{訳|わけ}ありません。", vi: "Em đã để sót việc kiểm tra. Em xin lỗi.", nuance_vi: "Trang trọng hơn, hợp với cấp trên cao." },
    ],
    other_situations: [
      { situation_vi: "Nhắc đồng nghiệp chưa trả lời email", ja: "この{間|あいだ}のメール、もう{見|み}てもらえた？", vi: "Email hôm trước cậu xem chưa?" },
    ],
    drills: [
      { prompt_vi: "Nhận là đã bỏ sót email", model_ja: "すみません、{見落|みお}としていました。", hint_vi: "Xin lỗi trước, rồi nói nguyên nhân." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{月曜日|げつようび}のメール、{見|み}てくれた？", npc_vi: "Em xem email hôm thứ hai chưa?",
        options: [
          O("すみません、{見落|みお}としていました。すぐ{確認|かくにん}します。", "Em xin lỗi, em bỏ sót. Em kiểm tra ngay.", "best", "Thành thật và nêu hành động tiếp theo."),
          O("{届|とど}いていないと{思|おも}います。", "Chắc là email chưa đến ạ.", "poor", "Đoán đại để né lỗi khi chưa kiểm tra hộp thư."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-resend-attachment",
    category: "email",
    level_hint: "N3",
    title: "Báo quên đính kèm và gửi lại",
    context: "Nguyễn vừa gửi email cho khách Kobayashi nhưng quên đính kèm bản vẽ. Khách gọi báo.",
    goal: "Xin lỗi vì quên đính kèm, gửi lại ngay và nhờ khách xác nhận.",
    characters: [
      { name: "小林", role: "Khách hàng" },
      { name: "グエン", role: "Nhân viên" },
    ],
    politeness: "keigo",
    lines: [
      L("小林", "グエンさん、{先|さき}ほどのメールに{図面|ずめん}が{付|つ}いていないようです。", "Chị Nguyễn, email lúc nãy hình như không có bản vẽ đính kèm."),
      L("グエン", "{大変|たいへん}{失礼|しつれい}いたしました。{添付|てんぷ}を{忘|わす}れておりました。", "Tôi thành thật xin lỗi. Tôi đã quên đính kèm."),
      L("グエン", "すぐにお{送|おく}り{直|なお}しいたします。", "Tôi sẽ gửi lại ngay."),
      L("小林", "お{願|ねが}いします。", "Nhờ chị."),
      L("グエン", "ただいま{再送|さいそう}いたしました。ファイルが{開|ひら}けるかご{確認|かくにん}いただけますか。", "Tôi vừa gửi lại rồi. Anh kiểm tra giúp xem có mở được tệp không ạ?"),
      L("小林", "はい、{届|とど}きました。{問題|もんだい}なく{開|ひら}けます。", "Vâng, đến rồi. Mở bình thường."),
      L("グエン", "ありがとうございます。お{手|て}{数|すう}をおかけしました。", "Cảm ơn anh. Đã làm anh mất công."),
    ],
    vocab_notes: [
      { term: "添付", reading: "てんぷ", meaning_vi: "đính kèm" },
      { term: "図面", reading: "ずめん", meaning_vi: "bản vẽ" },
      { term: "再送", reading: "さいそう", meaning_vi: "gửi lại" },
      { term: "お手数", reading: "おてすう", meaning_vi: "sự phiền phức, công sức" },
    ],
    grammar_notes: [
      { pattern: "〜ようです", note_vi: "Nói điều mình nhận thấy một cách nhẹ nhàng, không quy lỗi." },
      { pattern: "〜直す（送り直す）", note_vi: "Làm lại một việc để sửa cho đúng." },
    ],
    alternatives: [
      { ja: "{先|さき}ほどのメールに{添付|てんぷ}{漏|も}れがございました。{改|あらた}めてお{送|おく}りいたします。", vi: "Email trước đã sót tệp đính kèm. Tôi xin gửi lại.", nuance_vi: "Văn viết, dùng làm câu mở đầu email gửi lại." },
    ],
    other_situations: [
      { situation_vi: "Đính kèm nhầm tệp", ja: "{誤|あやま}ったファイルを{添付|てんぷ}してしまいました。お{手|て}{数|すう}ですが、{削除|さくじょ}をお{願|ねが}いいたします。", vi: "Tôi đã đính kèm nhầm tệp. Phiền anh/chị xóa giúp." },
    ],
    drills: [
      { prompt_vi: "Xin lỗi vì quên đính kèm", model_ja: "{添付|てんぷ}を{忘|わす}れておりました。{申|もう}し{訳|わけ}ございません。", hint_vi: "Dùng 忘れておりました." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{図面|ずめん}が{付|つ}いていないようです。", npc_vi: "Hình như không có bản vẽ đính kèm.",
        options: [
          O("{申|もう}し{訳|わけ}ございません。すぐに{再送|さいそう}いたします。", "Thành thật xin lỗi. Tôi gửi lại ngay.", "best", "Xin lỗi ngắn gọn và xử lý ngay."),
          O("そうですか。もう{一度|いちど}よく{見|み}てください。", "Vậy à. Anh xem kỹ lại đi.", "poor", "Đẩy lỗi sang khách trong khi mình chưa kiểm tra."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-check-received",
    category: "email",
    level_hint: "N4",
    title: "Hỏi đồng nghiệp đã nhận đủ tài liệu chưa",
    context: "Nguyễn đã gửi hai tệp cho đồng nghiệp Sato để chuẩn bị họp và muốn kiểm tra anh đã nhận đủ chưa.",
    goal: "Hỏi đã nhận đủ tài liệu chưa và gửi bổ sung tệp còn thiếu.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、{会議|かいぎ}の{資料|しりょう}は{届|とど}きましたか。", "Anh Sato, tài liệu họp đến chưa ạ?"),
      L("佐藤", "はい、{一|ひと}つ{届|とど}いていますよ。", "Ừ, anh nhận được một tệp rồi."),
      L("グエン", "{一|ひと}つだけですか。{全部|ぜんぶ}で{二|ふた}つ{送|おく}ったつもりでした。", "Chỉ một thôi ạ? Em cứ tưởng đã gửi cả hai."),
      L("佐藤", "{予算|よさん}の{表|ひょう}が{入|はい}っていないみたいです。", "Hình như thiếu bảng ngân sách."),
      L("グエン", "すみません。{今|いま}すぐ{送|おく}ります。", "Em xin lỗi. Em gửi ngay đây."),
      L("佐藤", "ありがとう。{届|とど}いたら{返事|へんじ}しますね。", "Cảm ơn nhé. Nhận được anh sẽ báo."),
    ],
    vocab_notes: [
      { term: "資料", reading: "しりょう", meaning_vi: "tài liệu" },
      { term: "予算", reading: "よさん", meaning_vi: "ngân sách" },
      { term: "表", reading: "ひょう", meaning_vi: "bảng biểu" },
      { term: "全部で", reading: "ぜんぶで", meaning_vi: "tổng cộng" },
    ],
    grammar_notes: [
      { pattern: "〜たつもりでした", note_vi: "Nói mình tưởng đã làm nhưng thực tế không phải." },
      { pattern: "〜みたいです", note_vi: "Phán đoán dựa trên điều quan sát được, văn nói." },
    ],
    alternatives: [
      { ja: "お{送|おく}りした{資料|しりょう}は、{不足|ふそく}なく{届|とど}いておりますでしょうか。", vi: "Tài liệu tôi gửi đã đến đầy đủ chưa ạ?", nuance_vi: "Trang trọng, dùng với khách hoặc bộ phận khác." },
    ],
    other_situations: [
      { situation_vi: "Tệp không mở được", ja: "ファイルが{開|ひら}けないので、もう{一度|いちど}{送|おく}ってもらえますか。", vi: "Tệp không mở được, gửi lại giúp mình nhé?" },
    ],
    drills: [
      { prompt_vi: "Hỏi tài liệu đã đến chưa", model_ja: "{資料|しりょう}は{届|とど}きましたか。", hint_vi: "Dùng động từ 届く." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{予算|よさん}の{表|ひょう}が{入|はい}っていないみたいです。", npc_vi: "Hình như thiếu bảng ngân sách.",
        options: [
          O("すみません。すぐに{送|おく}ります。", "Em xin lỗi. Em gửi ngay.", "best", "Xin lỗi và gửi bổ sung luôn."),
          O("え、{自分|じぶん}で{探|さが}してください。", "Ơ, anh tự tìm đi.", "poor", "Thiếu hợp tác, lỗi gửi thiếu là của mình."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-quote-request",
    category: "email",
    level_hint: "N2",
    title: "Soạn email yêu cầu báo giá",
    context: "ナカシマ cần mua 200 linh kiện. Nguyễn soạn email gửi nhà cung cấp và hỏi ý kiến chị Suzuki.",
    goal: "Nêu rõ mặt hàng, số lượng, thời hạn giao và hạn gửi báo giá.",
    characters: [
      { name: "グエン", role: "Nhân viên mua hàng" },
      { name: "鈴木", role: "Đàn chị" },
    ],
    politeness: "mixed",
    lines: [
      L("グエン", "{鈴木|すずき}さん、{部品|ぶひん}の{見積|みつ}もり{依頼|いらい}のメールを{作|つく}っています。", "Chị Suzuki, em đang soạn email yêu cầu báo giá linh kiện."),
      L("鈴木", "{品番|ひんばん}と{数量|すうりょう}は{入|い}れた？", "Em ghi mã hàng và số lượng chưa?"),
      L("グエン", "はい。{数量|すうりょう}は{200個|にひゃっこ}です。「{下記|かき}の{部品|ぶひん}につきまして、お{見積|みつ}もりをお{願|ねが}いいたします。」と{書|か}きました。", "Rồi ạ. Số lượng 200 cái. Em viết \"Kính đề nghị báo giá cho linh kiện dưới đây.\""),
      L("鈴木", "{希望|きぼう}の{納期|のうき}も{忘|わす}れずにね。", "Đừng quên ghi thời hạn giao mong muốn nhé."),
      L("グエン", "「{納期|のうき}は{来月末|らいげつまつ}を{希望|きぼう}しております。」を{追加|ついか}します。", "Em sẽ thêm \"Chúng tôi mong được giao vào cuối tháng sau.\""),
      L("グエン", "それから、「{今週|こんしゅう}{金曜日|きんようび}までにご{回答|かいとう}いただけますと{幸|さいわ}いです。」でいかがでしょうか。", "Ngoài ra, câu \"Rất mong nhận được phản hồi trước thứ sáu tuần này\" được không ạ?"),
      L("鈴木", "いいね。{相手|あいて}も{予定|よてい}が{立|た}てやすいと{思|おも}うよ。", "Được đấy. Bên kia cũng dễ sắp xếp."),
    ],
    vocab_notes: [
      { term: "見積依頼", reading: "みつもりいらい", meaning_vi: "yêu cầu báo giá" },
      { term: "品番", reading: "ひんばん", meaning_vi: "mã hàng" },
      { term: "数量", reading: "すうりょう", meaning_vi: "số lượng" },
      { term: "来月末", reading: "らいげつまつ", meaning_vi: "cuối tháng sau" },
    ],
    grammar_notes: [
      { pattern: "〜ていただけますと幸いです", note_vi: "Nhờ vả lịch sự trong email, không tạo cảm giác ép buộc." },
      { pattern: "〜ずに（忘れずに）", note_vi: "Làm mà không bỏ qua điều gì, tương đương 〜ないで." },
    ],
    alternatives: [
      { ja: "{下記|かき}の{条件|じょうけん}にて、お{見積書|みつもりしょ}をご{送付|そうふ}くださいますようお{願|ねが}い{申|もう}し{上|あ}げます。", vi: "Kính đề nghị quý công ty gửi bảng báo giá theo các điều kiện dưới đây.", nuance_vi: "Văn viết rất trang trọng, dùng với đối tác mới." },
    ],
    other_situations: [
      { situation_vi: "Hỏi giá khi đổi số lượng", ja: "{数量|すうりょう}を{500個|ごひゃっこ}にした{場合|ばあい}の{単価|たんか}も、あわせてお{知|し}らせください。", vi: "Vui lòng cho biết thêm đơn giá nếu số lượng là 500 cái." },
    ],
    drills: [
      { prompt_vi: "Viết câu đề nghị báo giá", model_ja: "{下記|かき}の{部品|ぶひん}のお{見積|みつ}もりをお{願|ねが}いいたします。", hint_vi: "Dùng お願いいたします." },
      { prompt_vi: "Nêu hạn phản hồi nhẹ nhàng", model_ja: "{金曜日|きんようび}までにご{回答|かいとう}いただけますと{幸|さいわ}いです。", hint_vi: "Kết thúc bằng 幸いです." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{希望|きぼう}の{納期|のうき}は{書|か}いた？", npc_vi: "Em ghi thời hạn giao mong muốn chưa?",
        options: [
          O("はい、{来月末|らいげつまつ}を{希望|きぼう}すると{書|か}きました。", "Vâng, em ghi là mong giao cuối tháng sau.", "best", "Trả lời cụ thể, cho thấy email đã đủ điều kiện."),
          O("{相手|あいて}が{決|き}めると{思|おも}います。", "Em nghĩ bên kia sẽ tự quyết.", "poor", "Không nêu thời hạn thì báo giá dễ không đúng nhu cầu."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-quote-check",
    category: "email",
    level_hint: "N3",
    title: "Kiểm tra email báo giá trước khi gửi",
    context: "Trước khi gửi email yêu cầu báo giá, Nguyễn nhờ trưởng phòng kiểm tra người nhận và nội dung.",
    goal: "Xin cấp trên kiểm tra trước khi gửi, sửa lỗi số lượng và xác nhận người nhận.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "部長", role: "Trưởng phòng" },
    ],
    politeness: "mixed",
    lines: [
      L("グエン", "{部長|ぶちょう}、{送|おく}る{前|まえ}に{内容|ないよう}をご{確認|かくにん}いただけますか。", "Trưởng phòng, anh kiểm tra nội dung giúp em trước khi gửi được không ạ?"),
      L("部長", "どれどれ。{宛先|あてさき}は{合|あ}っている？", "Xem nào. Người nhận đúng chưa?"),
      L("グエン", "はい、{営業部|えいぎょうぶ}の{中村|なかむら}{様|さま}です。", "Vâng, là anh Nakamura phòng kinh doanh ạ."),
      L("部長", "{数量|すうりょう}が「20」になっているよ。「200」じゃない？", "Số lượng đang ghi là 20 kìa. Phải là 200 chứ?"),
      L("グエン", "あっ、{本当|ほんとう}です。{直|なお}します。", "A, đúng thật. Em sửa ngay."),
      L("部長", "{金額|きんがく}にかかわるから、{数字|すうじ}は{必|かなら}ず{二回|にかい}{見|み}てね。", "Vì liên quan đến tiền nên con số nhất định phải xem hai lần nhé."),
      L("グエン", "はい、{気|き}をつけます。{直|なお}してから{送信|そうしん}いたします。", "Vâng, em sẽ chú ý. Sửa xong em sẽ gửi ạ."),
    ],
    vocab_notes: [
      { term: "宛先", reading: "あてさき", meaning_vi: "địa chỉ người nhận" },
      { term: "数字", reading: "すうじ", meaning_vi: "con số" },
      { term: "金額", reading: "きんがく", meaning_vi: "số tiền" },
      { term: "送信", reading: "そうしん", meaning_vi: "gửi (email)" },
    ],
    grammar_notes: [
      { pattern: "〜にかかわる", note_vi: "Liên quan trực tiếp đến một điều quan trọng." },
      { pattern: "〜てから", note_vi: "Làm xong việc trước rồi mới làm việc sau." },
    ],
    alternatives: [
      { ja: "お{手|て}すきの{際|さい}に、メールの{文面|ぶんめん}を{見|み}ていただけないでしょうか。", vi: "Khi nào anh rảnh, anh xem giúp em câu chữ email được không ạ?", nuance_vi: "Không thúc ép, hợp khi cấp trên đang bận." },
    ],
    other_situations: [
      { situation_vi: "Lỡ gửi khi còn sai số", ja: "{先|さき}ほどのメールの{数量|すうりょう}に{誤|あやま}りがございました。{正|ただ}しくは{200個|にひゃっこ}です。", vi: "Số lượng trong email lúc nãy có sai sót. Số đúng là 200 cái." },
    ],
    drills: [
      { prompt_vi: "Nhờ cấp trên kiểm tra trước khi gửi", model_ja: "{送|おく}る{前|まえ}にご{確認|かくにん}いただけますか。", hint_vi: "Dùng 〜前に và いただけますか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{数量|すうりょう}が{違|ちが}っているよ。", npc_vi: "Số lượng sai rồi kìa.",
        options: [
          O("{失礼|しつれい}しました。すぐに{直|なお}して、もう{一度|いちど}{確認|かくにん}します。", "Em xin lỗi. Em sửa ngay và kiểm tra lại.", "best", "Nhận lỗi, sửa và kiểm tra lại."),
          O("{少|すこ}しの{違|ちが}いですから、このまま{送|おく}ります。", "Sai chút thôi nên em cứ gửi vậy.", "poor", "Sai số lượng ảnh hưởng đến giá, không thể gửi như vậy."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-meeting-invite",
    category: "email",
    level_hint: "N3",
    title: "Soạn thư mời họp",
    context: "Nguyễn được giao gửi thư mời họp dự án, cần ghi ngày giờ, địa điểm, chương trình và hạn xác nhận.",
    goal: "Viết thư mời họp đủ thông tin và nhờ người nhận xác nhận tham dự.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "mixed",
    lines: [
      L("田中", "グエンさん、{来週|らいしゅう}の{会議|かいぎ}の{案内|あんない}を{出|だ}してもらえる？", "Nguyễn, em gửi thư mời họp tuần sau giúp anh được không?"),
      L("グエン", "はい。{日時|にちじ}は{水曜日|すいようび}の{午後|ごご}{2時|にじ}から、でよろしいですか。", "Vâng. Thời gian là từ 2 giờ chiều thứ tư, đúng không ạ?"),
      L("田中", "うん、{場所|ばしょ}は{第一|だいいち}{会議室|かいぎしつ}ね。", "Ừ, địa điểm là phòng họp số một."),
      L("グエン", "では、こう{書|か}きます。「{下記|かき}のとおり{打|う}ち{合|あ}わせを{開催|かいさい}いたします。」", "Vậy em viết thế này: \"Chúng tôi tổ chức buổi họp như dưới đây.\""),
      L("グエン", "「ご{出欠|しゅっけつ}を{月曜日|げつようび}までにお{知|し}らせください。」も{入|い}れます。", "Em cũng thêm \"Xin cho biết có tham dự hay không trước thứ hai.\""),
      L("田中", "{議題|ぎだい}も{書|か}いておくと、みんな{準備|じゅんび}しやすいよ。", "Ghi cả chương trình thì mọi người dễ chuẩn bị."),
      L("グエン", "わかりました。{議題|ぎだい}を{追加|ついか}して{送|おく}ります。", "Vâng ạ. Em thêm chương trình rồi gửi."),
    ],
    vocab_notes: [
      { term: "案内", reading: "あんない", meaning_vi: "thông báo, thư mời" },
      { term: "出欠", reading: "しゅっけつ", meaning_vi: "tham dự hay vắng mặt" },
      { term: "議題", reading: "ぎだい", meaning_vi: "chương trình, nội dung bàn" },
      { term: "開催", reading: "かいさい", meaning_vi: "tổ chức" },
    ],
    grammar_notes: [
      { pattern: "下記のとおり〜いたします", note_vi: "Mẫu quen thuộc để thông báo, sau đó liệt kê chi tiết." },
      { pattern: "〜てもらえる？", note_vi: "Cấp trên nhờ cấp dưới bằng thể thân mật." },
    ],
    alternatives: [
      { ja: "ご{多忙|たぼう}の{折|おり}とは{存|ぞん}じますが、ご{出席|しゅっせき}くださいますようお{願|ねが}い{申|もう}し{上|あ}げます。", vi: "Biết quý vị đang bận rộn, kính mong quý vị tham dự.", nuance_vi: "Rất trang trọng, dùng khi mời khách bên ngoài." },
    ],
    other_situations: [
      { situation_vi: "Thông báo đổi địa điểm họp", ja: "{会議|かいぎ}の{場所|ばしょ}が{第二|だいに}{会議室|かいぎしつ}に{変|か}わりました。", vi: "Địa điểm họp đã đổi sang phòng họp số hai." },
    ],
    drills: [
      { prompt_vi: "Nhờ báo có tham dự hay không", model_ja: "ご{出欠|しゅっけつ}をお{知|し}らせください。", hint_vi: "Dùng ご出欠." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{案内|あんない}には{何|なに}を{書|か}く？", npc_vi: "Trong thư mời em ghi những gì?",
        options: [
          O("{日時|にちじ}、{場所|ばしょ}、{議題|ぎだい}と、{返事|へんじ}の{期限|きげん}を{書|か}きます。", "Em ghi ngày giờ, địa điểm, chương trình và hạn trả lời.", "best", "Đủ các thông tin người nhận cần."),
          O("{会議|かいぎ}があることだけ{書|か}きます。", "Em chỉ ghi là có họp.", "poor", "Thiếu thông tin, người nhận phải hỏi lại."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mail-meeting-reply",
    category: "email",
    level_hint: "N5",
    title: "Trả lời thư mời họp",
    context: "Nguyễn và đồng nghiệp Yamada nhận được thư mời họp. Nguyễn dự được, Yamada thì không.",
    goal: "Trả lời đơn giản là tham dự hoặc xin vắng, kèm lý do ngắn.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{山田|やまだ}さん、{会議|かいぎ}のメールを{見|み}ましたか。", "Anh Yamada, anh xem email mời họp chưa?"),
      L("山田", "はい。でも、{水曜日|すいようび}は{休|やす}みなんです。", "Rồi. Nhưng thứ tư tôi nghỉ."),
      L("グエン", "じゃあ、{返事|へんじ}を{書|か}きましょう。", "Vậy mình viết trả lời đi."),
      L("山田", "「すみません。{水曜日|すいようび}は{欠席|けっせき}します。」でいいですか。", "\"Xin lỗi. Thứ tư tôi xin vắng.\" như vậy được không?"),
      L("グエン", "いいと{思|おも}います。{私|わたし}は「{出席|しゅっせき}します。よろしくお{願|ねが}いします。」と{書|か}きます。", "Tôi thấy được. Tôi sẽ viết \"Tôi sẽ tham dự. Rất mong được giúp đỡ.\""),
      L("山田", "{後|あと}で{資料|しりょう}を{見|み}せてください。", "Sau đó cho tôi xem tài liệu nhé."),
      L("グエン", "はい、わかりました。", "Vâng, được ạ."),
    ],
    vocab_notes: [
      { term: "出席", reading: "しゅっせき", meaning_vi: "tham dự" },
      { term: "欠席", reading: "けっせき", meaning_vi: "vắng mặt" },
      { term: "休み", reading: "やすみ", meaning_vi: "ngày nghỉ" },
    ],
    grammar_notes: [
      { pattern: "〜なんです", note_vi: "Giải thích lý do hoặc hoàn cảnh của mình." },
      { pattern: "〜ましょう", note_vi: "Rủ người nghe cùng làm một việc." },
    ],
    alternatives: [
      { ja: "{申|もう}し{訳|わけ}ありませんが、{都合|つごう}により{欠席|けっせき}させていただきます。", vi: "Rất tiếc, vì có việc riêng nên tôi xin phép vắng mặt.", nuance_vi: "Lịch sự hơn, dùng khi trả lời cấp trên hoặc khách." },
    ],
    other_situations: [
      { situation_vi: "Báo sẽ đến muộn", ja: "{10分|じゅっぷん}ぐらい{遅|おく}れて{参加|さんか}します。", vi: "Tôi sẽ tham gia muộn khoảng 10 phút." },
    ],
    drills: [
      { prompt_vi: "Trả lời sẽ tham dự", model_ja: "{出席|しゅっせき}します。よろしくお{願|ねが}いします。", hint_vi: "Dùng 出席します." },
      { prompt_vi: "Xin vắng mặt", model_ja: "すみません。{欠席|けっせき}します。", hint_vi: "Xin lỗi trước rồi nói 欠席します." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{水曜日|すいようび}の{会議|かいぎ}に{来|き}ますか。", npc_vi: "Bạn có đến họp thứ tư không?",
        options: [
          O("はい、{出席|しゅっせき}します。", "Vâng, tôi sẽ tham dự.", "best", "Trả lời rõ ràng."),
          O("たぶん。わかりません。", "Chắc thế. Không biết.", "poor", "Mơ hồ khiến người tổ chức không sắp xếp được."),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
