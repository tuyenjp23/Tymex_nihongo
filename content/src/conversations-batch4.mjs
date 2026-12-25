// Lô hội thoại 4 — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch4 = [
  // ===== Báo cáo tuần =====
  {
    key: "rpt-weekly-leader",
    category: "report-contact",
    level_hint: "N3",
    title: "Báo cáo công việc trong tuần cho trưởng nhóm",
    context: "Chiều thứ sáu ở ナカシマ, Nguyễn báo cáo tiến độ công việc trong tuần cho trưởng nhóm Tanaka.",
    goal: "Báo cáo theo thứ tự việc đã xong, việc đang làm và kế hoạch tuần sau.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{今週|こんしゅう}の{進捗|しんちょく}をご{報告|ほうこく}してもよろしいですか。", "Anh Tanaka, em báo cáo tiến độ tuần này được không ạ?"),
      L("田中", "はい、お{願|ねが}いします。", "Được, em nói đi."),
      L("グエン", "まず、{図面|ずめん}の{修正|しゅうせい}は{全部|ぜんぶ}{終|お}わりました。", "Trước hết, việc sửa bản vẽ đã xong toàn bộ ạ."),
      L("グエン", "{部品表|ぶひんひょう}の{作成|さくせい}は{七割|ななわり}ぐらい{進|すす}んでいます。", "Việc lập bảng linh kiện đã được khoảng 70% ạ."),
      L("田中", "{何|なに}か{困|こま}っていることはありますか。", "Có gì đang vướng không?"),
      L("グエン", "いいえ、{今|いま}のところ{問題|もんだい}ありません。{来週|らいしゅう}の{火曜日|かようび}には{提出|ていしゅつ}できる{見込|みこ}みです。", "Không ạ, hiện chưa có vấn đề gì. Dự kiến thứ ba tuần sau em nộp được."),
      L("田中", "わかりました。この{調子|ちょうし}でお{願|ねが}いします。", "Anh rõ rồi. Cứ giữ nhịp này nhé."),
    ],
    vocab_notes: [
      { term: "進捗", reading: "しんちょく", meaning_vi: "tiến độ" },
      { term: "部品表", reading: "ぶひんひょう", meaning_vi: "bảng kê linh kiện" },
      { term: "見込み", reading: "みこみ", meaning_vi: "dự kiến, triển vọng" },
      { term: "今のところ", reading: "いまのところ", meaning_vi: "cho đến lúc này" },
    ],
    grammar_notes: [
      { pattern: "〜見込みです", note_vi: "Nói dự đoán có căn cứ về thời điểm hoặc kết quả, hay dùng khi báo cáo." },
      { pattern: "まず、〜", note_vi: "Mở đầu trình tự báo cáo, giúp người nghe theo dõi dễ hơn." },
    ],
    alternatives: [
      { ja: "{今週|こんしゅう}の{状況|じょうきょう}を{簡単|かんたん}にご{共有|きょうゆう}いたします。", vi: "Em xin chia sẻ ngắn gọn tình hình tuần này.", nuance_vi: "Trang trọng hơn, hợp khi báo cáo trước nhiều người." },
    ],
    other_situations: [
      { situation_vi: "Báo cáo khi công việc bị chậm", ja: "{予定|よてい}より{二日|ふつか}ほど{遅|おく}れています。", vi: "Em đang chậm khoảng hai ngày so với kế hoạch." },
    ],
    drills: [
      { prompt_vi: "Nói việc sửa bản vẽ đã xong toàn bộ", model_ja: "{図面|ずめん}の{修正|しゅうせい}は{全部|ぜんぶ}{終|お}わりました。", hint_vi: "Nêu tên việc trước, rồi trạng thái." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{部品表|ぶひんひょう}はどうなっていますか。", npc_vi: "Bảng linh kiện thế nào rồi?",
        options: [
          O("{七割|ななわり}ぐらい{終|お}わりました。{火曜日|かようび}に{提出|ていしゅつ}します。", "Xong khoảng 70% rồi ạ. Thứ ba em nộp.", "best", "Có con số tiến độ và hạn hoàn thành rõ ràng.", null),
          O("まあまあです。", "Cũng tàm tạm ạ.", "poor", "Mơ hồ, cấp trên không nắm được tiến độ thực tế.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "rpt-weekly-before-meeting",
    category: "report-contact",
    level_hint: "N4",
    title: "Báo cáo tuần ngắn trước cuộc họp",
    context: "Năm phút trước cuộc họp nhóm, trưởng nhóm Suzuki hỏi nhanh Nguyễn về công việc tuần này.",
    goal: "Tóm tắt công việc trong một hai câu và cho biết sẽ trình bày gì trong họp.",
    characters: [
      { name: "鈴木", role: "Trưởng nhóm" },
      { name: "グエン", role: "Nhân viên" },
    ],
    politeness: "polite",
    lines: [
      L("鈴木", "グエンさん、{会議|かいぎ}の{前|まえ}に、{今週|こんしゅう}のことを{簡単|かんたん}に{教|おし}えてください。", "Nguyễn, trước khi họp, cho anh biết ngắn gọn việc tuần này nhé."),
      L("グエン", "はい。{見積|みつも}りを{三件|さんけん}{出|だ}しました。", "Vâng. Em đã gửi ba bản báo giá."),
      L("鈴木", "{返事|へんじ}は{来|き}ましたか。", "Đã có phản hồi chưa?"),
      L("グエン", "{一件|いっけん}だけ{来|き}ました。あとの{二件|にけん}はまだです。", "Mới có một. Hai cái còn lại chưa ạ."),
      L("鈴木", "じゃあ、{会議|かいぎ}ではその{一件|いっけん}を{話|はな}してください。", "Vậy trong họp em nói về cái đó nhé."),
      L("グエン", "わかりました。{二分|にふん}ぐらいで{説明|せつめい}します。", "Vâng ạ. Em sẽ trình bày trong khoảng hai phút."),
    ],
    vocab_notes: [
      { term: "見積り", reading: "みつもり", meaning_vi: "báo giá" },
      { term: "返事", reading: "へんじ", meaning_vi: "phản hồi, câu trả lời" },
      { term: "説明", reading: "せつめい", meaning_vi: "giải thích, trình bày" },
    ],
    grammar_notes: [
      { pattern: "〜だけ", note_vi: "Giới hạn số lượng: chỉ có chừng đó." },
      { pattern: "〜はまだです", note_vi: "Nói ngắn gọn rằng việc gì đó chưa xảy ra." },
    ],
    alternatives: [
      { ja: "{結論|けつろん}から{申|もう}し{上|あ}げますと、{見積|みつも}りは{三件|さんけん}{提出|ていしゅつ}{済|ず}みです。", vi: "Xin nói kết luận trước: đã nộp xong ba bản báo giá.", nuance_vi: "Trang trọng, hợp với cấp trên cao hơn hoặc báo cáo chính thức." },
    ],
    other_situations: [
      { situation_vi: "Chưa chuẩn bị xong phần báo cáo", ja: "すみません、{五分|ごふん}だけ{時間|じかん}をもらえますか。", vi: "Xin lỗi, cho em xin năm phút được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói mới có một phản hồi", model_ja: "{返事|へんじ}は{一件|いっけん}だけ{来|き}ました。", hint_vi: "Đặt だけ sau số lượng." },
      { prompt_vi: "Nói đã gửi ba bản báo giá", model_ja: "{見積|みつも}りを{三件|さんけん}{出|だ}しました。", hint_vi: "Đếm việc bằng 件." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今週|こんしゅう}はどうでしたか。", npc_vi: "Tuần này thế nào?",
        options: [
          O("{見積|みつも}りを{三件|さんけん}{出|だ}して、{一件|いっけん}{返事|へんじ}がありました。", "Em đã gửi ba báo giá và có một phản hồi.", "best", "Ngắn gọn mà đủ thông tin chính.", null),
          O("いろいろやりましたので、{長|なが}くなりますが。", "Em làm nhiều thứ lắm, nói sẽ hơi dài ạ.", "poor", "Ngay trước họp cần tóm tắt ngắn, không nên mở đầu dài dòng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Báo cáo sự cố =====
  {
    key: "rpt-incident-first",
    category: "report-contact",
    level_hint: "N3",
    title: "Báo sự cố giao nhầm tài liệu cho cấp trên",
    context: "Nguyễn phát hiện mình đã gửi cho khách bản vẽ phiên bản cũ và lập tức báo trưởng phòng Yamada.",
    goal: "Báo ngay sự cố, nói rõ việc đã xảy ra và việc đã làm, không bào chữa.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、{至急|しきゅう}ご{報告|ほうこく}したいことがあります。", "Thưa trưởng phòng, em có việc khẩn cần báo cáo."),
      L("山田", "どうしましたか。", "Có chuyện gì vậy?"),
      L("グエン", "お{客様|きゃくさま}に{古|ふる}い{版|はん}の{図面|ずめん}を{送|おく}ってしまいました。", "Em đã lỡ gửi cho khách bản vẽ phiên bản cũ."),
      L("山田", "いつ{送|おく}りましたか。{先方|せんぽう}はもう{見|み}ましたか。", "Gửi lúc nào? Bên khách đã xem chưa?"),
      L("グエン", "{今朝|けさ}の{九時|くじ}です。{先|さき}ほど{電話|でんわ}で{確認|かくにん}したところ、まだ{開|ひら}いていないそうです。", "9 giờ sáng nay ạ. Em vừa gọi xác nhận thì nghe nói họ chưa mở."),
      L("山田", "では、すぐに{正|ただ}しい{版|はん}を{送|おく}って、おわびの{一言|ひとこと}を{添|そ}えてください。", "Vậy gửi ngay bản đúng và kèm một lời xin lỗi."),
      L("グエン", "かしこまりました。{申|もう}し{訳|わけ}ございませんでした。", "Vâng ạ. Em thành thật xin lỗi."),
    ],
    vocab_notes: [
      { term: "至急", reading: "しきゅう", meaning_vi: "khẩn cấp, ngay lập tức" },
      { term: "版", reading: "はん", meaning_vi: "phiên bản" },
      { term: "先方", reading: "せんぽう", meaning_vi: "phía đối tác" },
      { term: "添える", reading: "そえる", meaning_vi: "kèm thêm" },
    ],
    grammar_notes: [
      { pattern: "〜てしまいました", note_vi: "Nói việc lỡ làm, có ý hối tiếc; phù hợp khi nhận lỗi." },
      { pattern: "〜たところ、〜そうです", note_vi: "Sau khi làm một việc thì biết được thông tin, そうです là nghe người khác nói lại." },
    ],
    alternatives: [
      { ja: "{私|わたくし}の{確認|かくにん}{不足|ぶそく}で、{誤|あやま}った{図面|ずめん}を{送付|そうふ}してしまいました。", vi: "Do em kiểm tra không kỹ nên đã gửi nhầm bản vẽ.", nuance_vi: "Trang trọng, nhận rõ trách nhiệm về mình." },
    ],
    other_situations: [
      { situation_vi: "Báo sự cố máy tính bị treo làm mất dữ liệu", ja: "パソコンが{止|と}まって、{作業中|さぎょうちゅう}のデータが{消|き}えてしまいました。", vi: "Máy tính bị treo, dữ liệu đang làm dở bị mất rồi ạ." },
    ],
    drills: [
      { prompt_vi: "Mở đầu khi cần báo gấp", model_ja: "{至急|しきゅう}ご{報告|ほうこく}したいことがあります。", hint_vi: "Dùng 至急 và ご報告." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{先方|せんぽう}はもう{見|み}ましたか。", npc_vi: "Bên khách đã xem chưa?",
        options: [
          O("{電話|でんわ}で{確認|かくにん}しました。まだ{開|ひら}いていないそうです。", "Em đã gọi xác nhận. Nghe nói họ chưa mở ạ.", "best", "Đã chủ động kiểm tra và trả lời đúng sự thật.", null),
          O("たぶん、{大丈夫|だいじょうぶ}だと{思|おも}います。", "Chắc là không sao đâu ạ.", "poor", "Đoán mò khi có sự cố rất nguy hiểm; cần xác nhận rồi mới trả lời.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "rpt-incident-countermeasure",
    category: "report-contact",
    level_hint: "N2",
    title: "Báo sự cố kèm đề xuất khắc phục",
    context: "Máy chủ chia sẻ tài liệu của phòng bị lỗi khiến một số tệp không mở được. Nguyễn báo trưởng phòng Yamada và đề xuất cách xử lý.",
    goal: "Báo cáo phạm vi ảnh hưởng, nguyên nhân đang nghi ngờ và đề xuất cách khắc phục, phòng ngừa.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、{共有|きょうゆう}サーバーの{件|けん}でご{報告|ほうこく}がございます。", "Thưa trưởng phòng, em xin báo cáo về việc máy chủ chia sẻ."),
      L("山田", "{聞|き}いています。{影響|えいきょう}はどの{程度|ていど}ですか。", "Tôi nghe đây. Ảnh hưởng đến mức nào?"),
      L("グエン", "{設計|せっけい}フォルダーの{一部|いちぶ}のファイルが{開|ひら}けない{状態|じょうたい}です。{昨日|きのう}の{夜|よる}の{更新|こうしん}が{原因|げんいん}ではないかと{考|かんが}えております。", "Một số tệp trong thư mục thiết kế đang không mở được. Em cho rằng nguyên nhân có thể là đợt cập nhật tối qua."),
      L("山田", "{対応|たいおう}{案|あん}はありますか。", "Em có phương án xử lý không?"),
      L("グエン", "はい。まず{一昨日|おととい}のバックアップから{復元|ふくげん}し、{不足分|ふそくぶん}は{担当者|たんとうしゃ}に{再|さい}{保存|ほぞん}してもらうのはいかがでしょうか。", "Có ạ. Trước hết khôi phục từ bản sao lưu hôm kia, phần thiếu thì nhờ người phụ trách lưu lại, anh thấy thế nào ạ?"),
      L("山田", "いいでしょう。{再発|さいはつ}{防止|ぼうし}についてはどうしますか。", "Được đấy. Còn chuyện ngăn tái diễn thì sao?"),
      L("グエン", "{今後|こんご}は{更新前|こうしんまえ}に{必|かなら}ずバックアップを{取|と}る{手順|てじゅん}にしたいと{存|ぞん}じます。", "Từ nay em muốn đưa vào quy trình: luôn sao lưu trước khi cập nhật."),
      L("山田", "わかりました。{復元|ふくげん}が{終|お}わったら、もう{一度|いちど}{報告|ほうこく}してください。", "Được rồi. Khôi phục xong thì báo lại cho tôi."),
    ],
    vocab_notes: [
      { term: "影響", reading: "えいきょう", meaning_vi: "ảnh hưởng" },
      { term: "復元", reading: "ふくげん", meaning_vi: "khôi phục" },
      { term: "再発防止", reading: "さいはつぼうし", meaning_vi: "phòng ngừa tái diễn" },
      { term: "手順", reading: "てじゅん", meaning_vi: "quy trình, trình tự" },
    ],
    grammar_notes: [
      { pattern: "〜のではないかと考えております", note_vi: "Nêu giả thuyết về nguyên nhân một cách thận trọng, không khẳng định khi chưa chắc." },
      { pattern: "〜てもらうのはいかがでしょうか", note_vi: "Đề xuất phương án nhờ người khác làm, để cấp trên quyết định." },
    ],
    alternatives: [
      { ja: "{原因|げんいん}は{調査中|ちょうさちゅう}ですが、{暫定|ざんてい}{対応|たいおう}としてバックアップからの{復元|ふくげん}を{進|すす}めたく{存|ぞん}じます。", vi: "Nguyên nhân đang được điều tra, trước mắt em xin tiến hành khôi phục từ bản sao lưu.", nuance_vi: "Trang trọng, tách rõ xử lý tạm thời và điều tra nguyên nhân." },
    ],
    other_situations: [
      { situation_vi: "Báo lại sau khi khắc phục xong", ja: "{復元|ふくげん}が{完了|かんりょう}し、すべてのファイルが{開|ひら}けることを{確認|かくにん}いたしました。", vi: "Đã khôi phục xong và xác nhận mọi tệp đều mở được." },
    ],
    drills: [
      { prompt_vi: "Đề xuất khôi phục từ bản sao lưu", model_ja: "バックアップから{復元|ふくげん}するのはいかがでしょうか。", hint_vi: "Dùng いかがでしょうか để xin ý kiến." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{対応|たいおう}{案|あん}はありますか。", npc_vi: "Em có phương án xử lý không?",
        options: [
          O("バックアップから{復元|ふくげん}する{案|あん}を{考|かんが}えております。いかがでしょうか。", "Em đang nghĩ phương án khôi phục từ bản sao lưu. Anh thấy thế nào ạ?", "best", "Có đề xuất cụ thể và để cấp trên phán đoán.", null),
          O("どうすればいいか、{部長|ぶちょう}が{決|き}めてください。", "Làm thế nào thì trưởng phòng quyết giúp em.", "poor", "Chỉ báo vấn đề mà đẩy hết quyết định; nên mang theo ít nhất một phương án.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Xin ý kiến cấp trên =====
  {
    key: "rpt-consult-small-decision",
    category: "report-contact",
    level_hint: "N4",
    title: "Xin ý kiến về một quyết định nhỏ",
    context: "Nguyễn được giao đặt cơm hộp cho buổi họp và hỏi chị Sato nên chọn loại nào trong ngân sách.",
    goal: "Đưa ra hai lựa chọn, nêu đề xuất của mình và xin cấp trên quyết định.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Cấp trên" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、{一|ひと}つ{相談|そうだん}してもいいですか。", "Chị Sato, em hỏi ý kiến một việc được không ạ?"),
      L("佐藤", "はい、どうぞ。", "Được, em nói đi."),
      L("グエン", "{会議|かいぎ}のお{弁当|べんとう}ですが、{魚|さかな}と{肉|にく}のどちらがいいでしょうか。", "Về cơm hộp cho buổi họp, chọn cá hay thịt thì tốt ạ?"),
      L("佐藤", "グエンさんはどう{思|おも}いますか。", "Nguyễn nghĩ sao?"),
      L("グエン", "{肉|にく}が{苦手|にがて}な{方|かた}もいるので、{半分|はんぶん}ずつがいいと{思|おも}います。", "Có người không thích thịt nên em nghĩ chia mỗi loại một nửa thì hay."),
      L("佐藤", "いいですね。それでお{願|ねが}いします。", "Được đấy. Cứ làm vậy nhé."),
      L("グエン", "はい、すぐに{注文|ちゅうもん}します。", "Vâng, em đặt ngay ạ."),
    ],
    vocab_notes: [
      { term: "相談", reading: "そうだん", meaning_vi: "hỏi ý kiến, bàn bạc" },
      { term: "弁当", reading: "べんとう", meaning_vi: "cơm hộp" },
      { term: "苦手", reading: "にがて", meaning_vi: "không thích, không giỏi" },
      { term: "半分ずつ", reading: "はんぶんずつ", meaning_vi: "mỗi bên một nửa" },
    ],
    grammar_notes: [
      { pattern: "AとBのどちらがいいでしょうか", note_vi: "Hỏi người nghe chọn một trong hai phương án." },
      { pattern: "〜ので、〜と思います", note_vi: "Nêu lý do rồi mới nêu ý kiến của mình." },
    ],
    alternatives: [
      { ja: "お{弁当|べんとう}の{件|けん}、ご{意見|いけん}をいただけますでしょうか。", vi: "Về việc cơm hộp, chị cho em xin ý kiến được không ạ?", nuance_vi: "Trang trọng hơn, hợp với cấp trên ít thân." },
    ],
    other_situations: [
      { situation_vi: "Xin phép tự quyết một việc nhỏ", ja: "この{件|けん}は、{私|わたし}のほうで{決|き}めてもいいでしょうか。", vi: "Việc này em tự quyết được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Hỏi nên chọn cá hay thịt", model_ja: "{魚|さかな}と{肉|にく}のどちらがいいでしょうか。", hint_vi: "Dùng mẫu AとBのどちら." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "グエンさんはどう{思|おも}いますか。", npc_vi: "Nguyễn nghĩ sao?",
        options: [
          O("{半分|はんぶん}ずつがいいと{思|おも}います。{肉|にく}が{苦手|にがて}な{方|かた}もいますから。", "Em nghĩ mỗi loại một nửa thì tốt, vì có người không thích thịt.", "best", "Nêu đề xuất kèm lý do.", null),
          O("{何|なん}でもいいです。", "Gì cũng được ạ.", "poor", "Được hỏi ý kiến mà trả lời vậy nghe thờ ơ, không giúp ích cho quyết định.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "rpt-consult-priority",
    category: "report-contact",
    level_hint: "N3",
    title: "Hỏi nên ưu tiên việc nào khi bị dồn việc",
    context: "Nguyễn cùng lúc nhận hai việc đều hạn ngày mai nên hỏi trưởng nhóm Tanaka thứ tự ưu tiên.",
    goal: "Trình bày các việc đang có cùng hạn chót và xin chỉ đạo việc nào làm trước.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{仕事|しごと}の{優先|ゆうせん}{順位|じゅんい}についてご{相談|そうだん}させてください。", "Anh Tanaka, cho em xin ý kiến về thứ tự ưu tiên công việc."),
      L("田中", "いいですよ。{何|なに}と{何|なに}がありますか。", "Được. Em đang có những việc gì?"),
      L("グエン", "{見積書|みつもりしょ}の{作成|さくせい}と、{検査|けんさ}{報告書|ほうこくしょ}の{修正|しゅうせい}です。どちらも{明日|あした}が{締|し}め{切|き}りなんです。", "Lập bản báo giá và sửa báo cáo kiểm tra. Cả hai đều hạn ngày mai ạ."),
      L("田中", "それぞれ、どのくらいかかりそうですか。", "Mỗi việc dự kiến mất bao lâu?"),
      L("グエン", "{見積書|みつもりしょ}は{三時間|さんじかん}、{報告書|ほうこくしょ}は{五時間|ごじかん}ほどです。", "Báo giá khoảng 3 tiếng, báo cáo khoảng 5 tiếng ạ."),
      L("田中", "では、{見積書|みつもりしょ}を{先|さき}にしてください。{報告書|ほうこくしょ}の{締|し}め{切|き}りは、{私|わたし}から{調整|ちょうせい}してみます。", "Vậy làm báo giá trước. Hạn của báo cáo để anh thử thu xếp."),
      L("グエン", "ありがとうございます。{助|たす}かります。", "Em cảm ơn anh. Đỡ quá ạ."),
    ],
    vocab_notes: [
      { term: "優先順位", reading: "ゆうせんじゅんい", meaning_vi: "thứ tự ưu tiên" },
      { term: "締め切り", reading: "しめきり", meaning_vi: "hạn chót" },
      { term: "調整", reading: "ちょうせい", meaning_vi: "điều chỉnh, thu xếp" },
    ],
    grammar_notes: [
      { pattern: "〜させてください", note_vi: "Xin phép được làm việc gì, khiêm tốn và lịch sự." },
      { pattern: "〜そうです（どのくらいかかりそう）", note_vi: "Phỏng đoán dựa trên tình hình hiện tại." },
    ],
    alternatives: [
      { ja: "{二件|にけん}が{重|かさ}なっておりまして、どちらを{優先|ゆうせん}すべきかご{指示|しじ}いただけますか。", vi: "Em đang bị trùng hai việc, anh chỉ đạo giúp nên ưu tiên việc nào ạ?", nuance_vi: "Trang trọng, dùng với cấp trên khi xin chỉ đạo." },
    ],
    other_situations: [
      { situation_vi: "Được giao thêm việc khi đang bận", ja: "{今|いま}の{仕事|しごと}を{後|あと}にしてもよろしいでしょうか。", vi: "Em để việc hiện tại lại sau có được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói cả hai việc đều hạn ngày mai", model_ja: "どちらも{明日|あした}が{締|し}め{切|き}りなんです。", hint_vi: "Dùng どちらも." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どのくらいかかりそうですか。", npc_vi: "Dự kiến mất bao lâu?",
        options: [
          O("{合|あ}わせて{八時間|はちじかん}ほどかかりそうです。", "Cộng lại chắc khoảng 8 tiếng ạ.", "best", "Ước lượng cụ thể giúp cấp trên sắp xếp.", null),
          O("やってみないと{分|わ}かりません。", "Chưa làm thì không biết được ạ.", "poor", "Không đưa được ước lượng nào; nên nói con số tạm tính.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Chia sẻ tài liệu họp =====
  {
    key: "mtg-send-materials",
    category: "meeting",
    level_hint: "N4",
    title: "Gửi tài liệu trước cuộc họp",
    context: "Nguyễn đã soạn xong tài liệu cho cuộc họp thứ năm và báo cho chị Sato biết đã gửi qua email.",
    goal: "Thông báo đã gửi tài liệu, nói rõ nội dung đính kèm và nhờ xác nhận.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Đồng nghiệp đi trước" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、{木曜日|もくようび}の{会議|かいぎ}の{資料|しりょう}を{送|おく}りました。", "Chị Sato, em đã gửi tài liệu cho cuộc họp thứ năm."),
      L("佐藤", "ありがとう。メールですか。", "Cảm ơn em. Gửi qua email hả?"),
      L("グエン", "はい、ファイルを{二|ふた}つ{添付|てんぷ}しました。", "Vâng, em đính kèm hai tệp."),
      L("佐藤", "{何|なに}と{何|なに}ですか。", "Là những gì vậy?"),
      L("グエン", "{売上|うりあげ}の{表|ひょう}と、{新|あたら}しい{計画|けいかく}の{説明|せつめい}です。", "Bảng doanh thu và phần giải thích kế hoạch mới ạ."),
      L("佐藤", "わかりました。{後|あと}で{開|ひら}いてみます。", "Chị biết rồi. Lát nữa chị mở xem."),
      L("グエン", "お{願|ねが}いします。{開|ひら}けないときは{言|い}ってください。", "Nhờ chị ạ. Nếu không mở được thì chị báo em nhé."),
    ],
    vocab_notes: [
      { term: "資料", reading: "しりょう", meaning_vi: "tài liệu" },
      { term: "添付", reading: "てんぷ", meaning_vi: "đính kèm" },
      { term: "売上", reading: "うりあげ", meaning_vi: "doanh thu" },
      { term: "計画", reading: "けいかく", meaning_vi: "kế hoạch" },
    ],
    grammar_notes: [
      { pattern: "〜てみます", note_vi: "Nói sẽ thử làm một việc." },
      { pattern: "〜ときは", note_vi: "Nêu trường hợp: khi xảy ra điều đó thì làm gì." },
    ],
    alternatives: [
      { ja: "{会議|かいぎ}の{資料|しりょう}を{添付|てんぷ}にてお{送|おく}りいたします。ご{確認|かくにん}のほど、よろしくお{願|ねが}いいたします。", vi: "Em xin gửi kèm tài liệu họp. Kính mong anh/chị kiểm tra.", nuance_vi: "Câu viết email trang trọng." },
    ],
    other_situations: [
      { situation_vi: "Quên đính kèm tệp và gửi lại", ja: "すみません、ファイルを{付|つ}け{忘|わす}れたので、もう{一度|いちど}{送|おく}ります。", vi: "Xin lỗi, em quên đính kèm tệp nên gửi lại ạ." },
    ],
    drills: [
      { prompt_vi: "Báo đã gửi tài liệu họp", model_ja: "{会議|かいぎ}の{資料|しりょう}を{送|おく}りました。", hint_vi: "Dùng thể ました cho việc đã xong." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{添付|てんぷ}は{何|なん}のファイルですか。", npc_vi: "Tệp đính kèm là gì vậy?",
        options: [
          O("{売上|うりあげ}の{表|ひょう}と{計画|けいかく}の{説明|せつめい}です。", "Là bảng doanh thu và phần giải thích kế hoạch ạ.", "best", "Nói rõ nội dung để người nhận biết trước.", null),
          O("{開|あ}ければ{分|わ}かりますよ。", "Mở ra là biết thôi ạ.", "poor", "Nghe thiếu tôn trọng người đi trước; nên trả lời thẳng nội dung.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mtg-ask-preread",
    category: "meeting",
    level_hint: "N3",
    title: "Đề nghị xem trước tài liệu",
    context: "Trước cuộc họp đánh giá thiết kế, Nguyễn nhờ trưởng phòng Yamada đọc trước tài liệu.",
    goal: "Nhờ cấp trên xem trước tài liệu, chỉ rõ phần quan trọng và thời hạn mong muốn.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、お{忙|いそが}しいところ{恐|おそ}れ{入|い}ります。", "Thưa trưởng phòng, xin lỗi vì làm phiền lúc anh đang bận."),
      L("山田", "はい、{何|なん}でしょう。", "Vâng, gì vậy?"),
      L("グエン", "{金曜日|きんようび}の{設計|せっけい}{会議|かいぎ}の{資料|しりょう}ですが、{事前|じぜん}に{目|め}を{通|とお}していただけないでしょうか。", "Về tài liệu cuộc họp thiết kế thứ sáu, anh có thể xem qua trước giúp em được không ạ?"),
      L("山田", "{何|なん}ページぐらいありますか。", "Khoảng bao nhiêu trang?"),
      L("グエン", "{十|じゅう}ページほどですが、{特|とく}に{三|さん}ページ{目|め}のコスト{比較|ひかく}をご{覧|らん}いただきたいです。", "Khoảng 10 trang, nhưng em đặc biệt mong anh xem phần so sánh chi phí ở trang 3."),
      L("山田", "わかりました。いつまでに{読|よ}めばいいですか。", "Được. Tôi cần đọc xong trước lúc nào?"),
      L("グエン", "{可能|かのう}でしたら、{木曜日|もくようび}の{午前中|ごぜんちゅう}にご{意見|いけん}をいただけると{幸|さいわ}いです。", "Nếu được, em mong nhận ý kiến của anh trong buổi sáng thứ năm ạ."),
      L("山田", "{了解|りょうかい}しました。{読|よ}んでおきます。", "Tôi hiểu rồi. Tôi sẽ đọc trước."),
    ],
    vocab_notes: [
      { term: "目を通す", reading: "めをとおす", meaning_vi: "xem qua, đọc lướt" },
      { term: "事前に", reading: "じぜんに", meaning_vi: "trước, từ trước" },
      { term: "比較", reading: "ひかく", meaning_vi: "so sánh" },
      { term: "幸いです", reading: "さいわいです", meaning_vi: "rất mừng, rất cảm kích (lịch sự)" },
    ],
    grammar_notes: [
      { pattern: "〜ていただけないでしょうか", note_vi: "Nhờ cấp trên hoặc khách làm việc gì, rất lịch sự." },
      { pattern: "ご覧いただく", note_vi: "Cách nói kính trọng của 見てもらう." },
    ],
    alternatives: [
      { ja: "{会議|かいぎ}の{前|まえ}に、{資料|しりょう}をご{確認|かくにん}いただけますと{助|たす}かります。", vi: "Nếu anh xem tài liệu trước cuộc họp thì em rất đỡ ạ.", nuance_vi: "Lịch sự nhưng nhẹ hơn, hợp với cấp trên quen thân." },
    ],
    other_situations: [
      { situation_vi: "Nhờ đồng nghiệp xem trước, cách nói thoải mái hơn", ja: "{会議|かいぎ}の{前|まえ}に、ちょっと{見|み}ておいてもらえる？", vi: "Trước khi họp cậu xem qua giúp tớ được không?" },
    ],
    drills: [
      { prompt_vi: "Nhờ cấp trên xem trước tài liệu", model_ja: "{事前|じぜん}に{目|め}を{通|とお}していただけないでしょうか。", hint_vi: "Dùng 目を通す và 〜ていただけないでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "いつまでに{読|よ}めばいいですか。", npc_vi: "Tôi cần đọc xong trước lúc nào?",
        options: [
          O("{木曜日|もくようび}の{午前中|ごぜんちゅう}にご{意見|いけん}をいただけると{幸|さいわ}いです。", "Em mong nhận ý kiến trong sáng thứ năm ạ.", "best", "Có thời hạn cụ thể và cách nói khiêm tốn.", null),
          O("なるべく{早|はや}く{読|よ}んでください。", "Anh đọc càng sớm càng tốt đi ạ.", "poor", "Không rõ hạn và nghe như thúc cấp trên.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Xác nhận quyết định trong họp =====
  {
    key: "mtg-recap-decisions",
    category: "meeting",
    level_hint: "N2",
    title: "Nhắc lại nội dung đã quyết định",
    context: "Cuối cuộc họp dự án, Nguyễn tóm tắt lại các quyết định để trưởng phòng Yamada và chị Sato xác nhận.",
    goal: "Tóm tắt rõ các điểm đã quyết, xin xác nhận và hứa gửi biên bản.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Trưởng phòng" },
      { name: "佐藤", role: "Đồng nghiệp" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{最後|さいご}に、{本日|ほんじつ}の{決定|けってい}{事項|じこう}を{確認|かくにん}させていただきます。", "Cuối cùng, em xin xác nhận lại các nội dung đã quyết định hôm nay."),
      L("グエン", "{一点目|いってんめ}、{納期|のうき}は{三月|さんがつ}{末|まつ}とする。{二点目|にてんめ}、{試作|しさく}は{二回|にかい}{行|おこな}う。{以上|いじょう}でよろしいでしょうか。", "Thứ nhất, hạn giao hàng là cuối tháng ba. Thứ hai, làm mẫu thử hai lần. Như vậy đúng chưa ạ?"),
      L("山田", "{二回目|にかいめ}の{試作|しさく}は、{必要|ひつよう}に{応|おう}じて{行|おこな}う、という{話|はなし}でしたね。", "Lần làm mẫu thứ hai là chỉ làm khi cần thiết, lúc nãy nói vậy nhỉ."),
      L("グエン", "{失礼|しつれい}いたしました。{二回目|にかいめ}は{必要|ひつよう}に{応|おう}じて{実施|じっし}、と{訂正|ていせい}いたします。", "Em xin lỗi. Em sửa lại: lần hai sẽ thực hiện khi cần."),
      L("佐藤", "{予算|よさん}の{件|けん}は{次回|じかい}に{持|も}ち{越|こ}しですよね。", "Chuyện ngân sách thì chuyển sang lần sau nhỉ."),
      L("グエン", "はい、その{通|とお}りです。{議事録|ぎじろく}は{本日|ほんじつ}{中|ちゅう}にお{送|おく}りいたします。", "Vâng, đúng vậy ạ. Em sẽ gửi biên bản trong hôm nay."),
      L("山田", "よろしくお{願|ねが}いします。", "Nhờ em nhé."),
    ],
    vocab_notes: [
      { term: "決定事項", reading: "けっていじこう", meaning_vi: "nội dung đã quyết định" },
      { term: "持ち越し", reading: "もちこし", meaning_vi: "chuyển sang lần sau" },
      { term: "議事録", reading: "ぎじろく", meaning_vi: "biên bản họp" },
      { term: "必要に応じて", reading: "ひつようにおうじて", meaning_vi: "tùy theo nhu cầu" },
    ],
    grammar_notes: [
      { pattern: "〜させていただきます", note_vi: "Cách khiêm nhường khi mình chủ động làm việc gì trước mọi người." },
      { pattern: "〜という話でしたね", note_vi: "Nhắc lại điều đã trao đổi để đối chiếu mà không phủ định thẳng." },
    ],
    alternatives: [
      { ja: "{念|ねん}のため、{決|き}まったことを{整理|せいり}いたします。", vi: "Để chắc chắn, em xin sắp xếp lại những điều đã quyết.", nuance_vi: "Lịch sự, mềm hơn so với cách nói xác nhận chính thức." },
    ],
    other_situations: [
      { situation_vi: "Không nghe rõ một quyết định và hỏi lại", ja: "{恐|おそ}れ{入|い}りますが、{納期|のうき}についてもう{一度|いちど}お{願|ねが}いできますか。", vi: "Xin lỗi, anh/chị nhắc lại giúp về hạn giao hàng được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Mở đầu phần tóm tắt cuối họp", model_ja: "{本日|ほんじつ}の{決定|けってい}{事項|じこう}を{確認|かくにん}させていただきます。", hint_vi: "Dùng 〜させていただきます." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{二回目|にかいめ}は、{必要|ひつよう}な{場合|ばあい}だけでしたよね。", npc_vi: "Lần thứ hai chỉ khi cần thôi mà nhỉ.",
        options: [
          O("{失礼|しつれい}いたしました。そのように{訂正|ていせい}いたします。", "Em xin lỗi. Em sẽ sửa lại như vậy ạ.", "best", "Nhận sai nhanh gọn và cập nhật ngay.", null),
          O("いえ、{私|わたし}のメモには{二回|にかい}と{書|か}いてあります。", "Không, ghi chú của em ghi là hai lần ạ.", "poor", "Khăng khăng theo ghi chú của mình trước mặt mọi người; nên xác nhận lại nhẹ nhàng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mtg-who-is-in-charge",
    category: "meeting",
    level_hint: "N4",
    title: "Hỏi ai phụ trách việc gì sau họp",
    context: "Họp xong, Nguyễn chưa rõ việc phân công nên hỏi lại đồng nghiệp Suzuki.",
    goal: "Hỏi rõ người phụ trách từng việc và xác nhận phần của mình.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "鈴木", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{鈴木|すずき}さん、さっきの{会議|かいぎ}のことで{聞|き}いてもいいですか。", "Anh Suzuki, em hỏi về cuộc họp lúc nãy được không ạ?"),
      L("鈴木", "いいですよ。", "Được chứ."),
      L("グエン", "お{客様|きゃくさま}への{連絡|れんらく}は、{誰|だれ}がするんですか。", "Việc liên lạc với khách thì ai làm vậy ạ?"),
      L("鈴木", "それは{私|わたし}がします。", "Việc đó anh làm."),
      L("グエン", "じゃあ、{会場|かいじょう}の{予約|よやく}は{私|わたし}ですか。", "Vậy đặt địa điểm là em ạ?"),
      L("鈴木", "そうです。{来週|らいしゅう}の{月曜日|げつようび}までにお{願|ねが}いします。", "Đúng rồi. Nhờ em làm trước thứ hai tuần sau."),
      L("グエン", "{月曜日|げつようび}までですね。わかりました。", "Trước thứ hai nhỉ. Em rõ rồi ạ."),
    ],
    vocab_notes: [
      { term: "担当", reading: "たんとう", meaning_vi: "phụ trách" },
      { term: "連絡", reading: "れんらく", meaning_vi: "liên lạc" },
      { term: "会場", reading: "かいじょう", meaning_vi: "địa điểm tổ chức" },
      { term: "予約", reading: "よやく", meaning_vi: "đặt trước" },
    ],
    grammar_notes: [
      { pattern: "〜んですか", note_vi: "Hỏi để được giải thích rõ tình hình, tự nhiên trong hội thoại." },
      { pattern: "〜までに", note_vi: "Chỉ hạn chót phải hoàn thành việc gì." },
    ],
    alternatives: [
      { ja: "{会場|かいじょう}の{予約|よやく}の{担当|たんとう}は、どなたでしょうか。", vi: "Người phụ trách đặt địa điểm là ai ạ?", nuance_vi: "Trang trọng, dùng khi hỏi trong họp hoặc với cấp trên." },
    ],
    other_situations: [
      { situation_vi: "Tự xung phong nhận việc", ja: "よかったら、それは{私|わたし}がやります。", vi: "Nếu được thì việc đó để em làm ạ." },
    ],
    drills: [
      { prompt_vi: "Hỏi ai sẽ liên lạc với khách", model_ja: "お{客様|きゃくさま}への{連絡|れんらく}は、{誰|だれ}がするんですか。", hint_vi: "Đưa việc cần hỏi lên đầu bằng は." },
      { prompt_vi: "Nhắc lại hạn để xác nhận", model_ja: "{月曜日|げつようび}までですね。", hint_vi: "Thêm ですね vào cuối." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{会場|かいじょう}の{予約|よやく}、お{願|ねが}いできますか。", npc_vi: "Em đặt địa điểm giúp được không?",
        options: [
          O("はい、わかりました。いつまでですか。", "Vâng, em nhận ạ. Hạn đến khi nào ạ?", "best", "Nhận việc và hỏi ngay hạn hoàn thành.", null),
          O("{誰|だれ}かがやると{思|おも}っていました。", "Em cứ tưởng có ai đó làm rồi.", "poor", "Thoái thác trách nhiệm; nên nhận việc hoặc nói rõ lý do không nhận được.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Xin lùi hạn =====
  {
    key: "rpt-extend-deadline",
    category: "report-contact",
    level_hint: "N3",
    title: "Xin lùi hạn nộp với lý do rõ ràng",
    context: "Khách đổi yêu cầu kỹ thuật vào phút chót nên Nguyễn xin trưởng phòng Yamada lùi hạn nộp bản thiết kế hai ngày.",
    goal: "Xin lùi hạn sớm, nêu lý do cụ thể và đưa ra ngày mới.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "山田", role: "Trưởng phòng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{部長|ぶちょう}、{設計図|せっけいず}の{締|し}め{切|き}りについてご{相談|そうだん}がございます。", "Thưa trưởng phòng, em có việc muốn xin ý kiến về hạn nộp bản thiết kế."),
      L("山田", "{明後日|あさって}の{予定|よてい}でしたね。どうしましたか。", "Theo kế hoạch là ngày kia nhỉ. Sao vậy?"),
      L("グエン", "{昨日|きのう}、お{客様|きゃくさま}から{仕様|しよう}の{変更|へんこう}がありまして、{一部|いちぶ}を{作|つく}り{直|なお}す{必要|ひつよう}が{出|で}てまいりました。", "Hôm qua khách thay đổi thông số kỹ thuật nên phát sinh việc phải làm lại một phần."),
      L("グエン", "{大変|たいへん}{恐縮|きょうしゅく}ですが、{二日|ふつか}{延|の}ばしていただけないでしょうか。", "Em rất ngại, nhưng anh có thể lùi giúp em hai ngày được không ạ?"),
      L("山田", "{理由|りゆう}はわかりました。{来週|らいしゅう}の{月曜日|げつようび}なら{間|ま}に{合|あ}いますか。", "Lý do thì tôi hiểu. Thứ hai tuần sau thì kịp chứ?"),
      L("グエン", "はい、{月曜日|げつようび}の{午前中|ごぜんちゅう}には{必|かなら}ず{提出|ていしゅつ}いたします。", "Vâng, em chắc chắn nộp trong sáng thứ hai ạ."),
      L("山田", "では、そうしましょう。{先方|せんぽう}には{私|わたし}からも{伝|つた}えておきます。", "Vậy làm thế đi. Phía khách tôi cũng sẽ báo."),
    ],
    vocab_notes: [
      { term: "仕様変更", reading: "しようへんこう", meaning_vi: "thay đổi thông số, yêu cầu kỹ thuật" },
      { term: "恐縮", reading: "きょうしゅく", meaning_vi: "áy náy, ngại (lịch sự)" },
      { term: "延ばす", reading: "のばす", meaning_vi: "kéo dài, lùi (hạn)" },
      { term: "間に合う", reading: "まにあう", meaning_vi: "kịp" },
    ],
    grammar_notes: [
      { pattern: "〜まして、", note_vi: "Dạng lịch sự của て, dùng để nêu lý do mềm mỏng trước lời đề nghị." },
      { pattern: "大変恐縮ですが", note_vi: "Câu đệm trước một lời nhờ khó, thể hiện sự áy náy." },
    ],
    alternatives: [
      { ja: "{誠|まこと}に{申|もう}し{訳|わけ}ございませんが、{期日|きじつ}を{月曜日|げつようび}に{変更|へんこう}させていただけますでしょうか。", vi: "Thành thật xin lỗi, anh/chị cho phép em đổi thời hạn sang thứ hai được không ạ?", nuance_vi: "Rất trang trọng, có thể dùng với khách hàng." },
    ],
    other_situations: [
      { situation_vi: "Xin lùi hạn vì bị ốm", ja: "{熱|ねつ}で{休|やす}んでいたため、{一日|いちにち}{延|の}ばしていただけますか。", vi: "Vì em nghỉ do bị sốt, anh lùi giúp em một ngày được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Xin lùi hạn hai ngày", model_ja: "{二日|ふつか}{延|の}ばしていただけないでしょうか。", hint_vi: "Dùng 延ばして và 〜ていただけないでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "いつなら{出|だ}せますか。", npc_vi: "Khi nào thì em nộp được?",
        options: [
          O("{月曜日|げつようび}の{午前中|ごぜんちゅう}に{提出|ていしゅつ}いたします。", "Em sẽ nộp trong sáng thứ hai ạ.", "best", "Đưa ra ngày giờ mới cụ thể, đáng tin.", null),
          O("できるだけ{頑張|がんば}ります。", "Em sẽ cố hết sức ạ.", "poor", "Không có mốc thời gian, cấp trên không thể lên kế hoạch.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "rpt-deadline-alternative",
    category: "report-contact",
    level_hint: "N2",
    title: "Trao đổi phương án thay thế khi không kịp hạn",
    context: "Nguyễn nhận ra không thể hoàn thành toàn bộ tài liệu đúng hạn và bàn với trưởng nhóm Suzuki phương án nộp từng phần.",
    goal: "Báo sớm nguy cơ trễ hạn và đề xuất phương án thay thế để cấp trên chọn.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "鈴木", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{鈴木|すずき}さん、このままだと{金曜日|きんようび}の{納品|のうひん}に{間|ま}に{合|あ}わない{恐|おそ}れがあります。", "Anh Suzuki, cứ thế này thì có nguy cơ không kịp bàn giao vào thứ sáu."),
      L("鈴木", "{早|はや}めに{言|い}ってくれて{助|たす}かります。どのくらい{残|のこ}っていますか。", "Em báo sớm là tốt. Còn lại bao nhiêu?"),
      L("グエン", "{操作|そうさ}{説明書|せつめいしょ}の{後半|こうはん}がまだです。そこで、{二|ふた}つ{案|あん}を{考|かんが}えました。", "Nửa sau của tài liệu hướng dẫn thao tác chưa xong. Vì vậy em nghĩ ra hai phương án."),
      L("グエン", "{一|ひと}つは{前半|ぜんはん}だけ{先|さき}に{納品|のうひん}する{案|あん}、もう{一|ひと}つは{応援|おうえん}を{一人|ひとり}お{願|ねが}いする{案|あん}です。", "Một là bàn giao nửa đầu trước, hai là xin thêm một người hỗ trợ."),
      L("鈴木", "{応援|おうえん}は{難|むずか}しいかもしれません。{先方|せんぽう}は{分割|ぶんかつ}でも{大丈夫|だいじょうぶ}でしょうか。", "Xin người hỗ trợ e là khó. Bên khách chấp nhận chia đợt không?"),
      L("グエン", "まだ{確認|かくにん}しておりません。ご{了承|りょうしょう}いただければ、すぐに{問|と}い{合|あ}わせます。", "Em chưa hỏi ạ. Nếu anh đồng ý em sẽ hỏi ngay."),
      L("鈴木", "わかりました。{後半|こうはん}の{期日|きじつ}も{一緒|いっしょ}に{提示|ていじ}してください。", "Được. Nhớ nêu luôn thời hạn cho phần sau."),
      L("グエン", "はい、{来週|らいしゅう}の{水曜日|すいようび}でご{提案|ていあん}いたします。", "Vâng, em sẽ đề xuất thứ tư tuần sau."),
    ],
    vocab_notes: [
      { term: "納品", reading: "のうひん", meaning_vi: "giao hàng, bàn giao" },
      { term: "分割", reading: "ぶんかつ", meaning_vi: "chia thành nhiều đợt" },
      { term: "応援", reading: "おうえん", meaning_vi: "hỗ trợ, tăng cường người" },
      { term: "了承", reading: "りょうしょう", meaning_vi: "chấp thuận" },
    ],
    grammar_notes: [
      { pattern: "〜恐れがあります", note_vi: "Cảnh báo khả năng xảy ra điều không tốt, dùng trong báo cáo." },
      { pattern: "このままだと〜", note_vi: "Nêu kết quả xấu nếu tình hình không thay đổi." },
    ],
    alternatives: [
      { ja: "{期日|きじつ}までの{完了|かんりょう}が{難|むずか}しい{状況|じょうきょう}ですので、{分割|ぶんかつ}{納品|のうひん}をご{検討|けんとう}いただけませんでしょうか。", vi: "Vì khó hoàn thành đúng hạn, xin anh/chị cân nhắc việc bàn giao từng đợt.", nuance_vi: "Trang trọng, dùng khi đề nghị với khách hoặc cấp trên cao hơn." },
    ],
    other_situations: [
      { situation_vi: "Đề xuất rút gọn nội dung để kịp hạn", ja: "{内容|ないよう}を{重要|じゅうよう}な{部分|ぶぶん}に{絞|しぼ}れば、{金曜日|きんようび}に{間|ま}に{合|あ}います。", vi: "Nếu thu hẹp vào phần quan trọng thì kịp thứ sáu." },
    ],
    drills: [
      { prompt_vi: "Cảnh báo có nguy cơ không kịp bàn giao", model_ja: "このままだと{納品|のうひん}に{間|ま}に{合|あ}わない{恐|おそ}れがあります。", hint_vi: "Mở đầu bằng このままだと." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{間|ま}に{合|あ}わないなら、どうしますか。", npc_vi: "Nếu không kịp thì em tính sao?",
        options: [
          O("{前半|ぜんはん}を{先|さき}に{納品|のうひん}し、{後半|こうはん}は{水曜日|すいようび}にする{案|あん}はいかがでしょうか。", "Phương án bàn giao nửa đầu trước, nửa sau vào thứ tư, anh thấy sao ạ?", "best", "Đưa phương án thay thế cụ thể kèm thời hạn.", null),
          O("{間|ま}に{合|あ}わないものは{仕方|しかた}がないです。", "Không kịp thì đành chịu thôi ạ.", "poor", "Buông xuôi, không có phương án; làm mất lòng tin.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  // ===== Nhắc tiến độ =====
  {
    key: "mtg-gentle-progress-check",
    category: "meeting",
    level_hint: "N4",
    title: "Hỏi tiến độ một cách nhẹ nhàng",
    context: "Sau buổi họp ngắn buổi sáng, Nguyễn hỏi chị Sato xem phần số liệu cho buổi họp đã làm đến đâu.",
    goal: "Hỏi tiến độ mà không gây áp lực và đề nghị giúp đỡ.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "佐藤", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{佐藤|さとう}さん、お{疲|つか}れ{様|さま}です。", "Chị Sato, chị vất vả rồi."),
      L("佐藤", "お{疲|つか}れ{様|さま}です。", "Em cũng vậy."),
      L("グエン", "{会議|かいぎ}で{使|つか}うデータのほうは、いかがですか。", "Phần số liệu dùng cho cuộc họp thế nào rồi ạ?"),
      L("佐藤", "あと{少|すこ}しです。{午後|ごご}には{送|おく}れると{思|おも}います。", "Còn một chút nữa. Chắc chiều chị gửi được."),
      L("グエン", "よかったです。{何|なに}か{手伝|てつだ}えることはありますか。", "May quá ạ. Có gì em giúp được không chị?"),
      L("佐藤", "じゃあ、{数字|すうじ}のチェックをお{願|ねが}いしてもいいですか。", "Vậy em kiểm tra số liệu giúp chị được không?"),
      L("グエン", "もちろんです。{送|おく}ってもらったら、すぐ{見|み}ます。", "Tất nhiên rồi ạ. Chị gửi là em xem ngay."),
    ],
    vocab_notes: [
      { term: "お疲れ様です", reading: "おつかれさまです", meaning_vi: "lời chào đồng nghiệp trong công ty" },
      { term: "手伝う", reading: "てつだう", meaning_vi: "giúp đỡ" },
      { term: "数字", reading: "すうじ", meaning_vi: "con số, số liệu" },
    ],
    grammar_notes: [
      { pattern: "〜のほうは、いかがですか", note_vi: "Hỏi thăm tình hình một cách vòng và nhẹ, không nghe như đòi." },
      { pattern: "〜てもらったら", note_vi: "Sau khi được người khác làm cho việc gì thì mình sẽ làm tiếp." },
    ],
    alternatives: [
      { ja: "お{忙|いそが}しいところすみません。データの{状況|じょうきょう}を{教|おし}えていただけますか。", vi: "Xin lỗi làm phiền lúc chị bận. Chị cho em biết tình hình số liệu được không ạ?", nuance_vi: "Lịch sự hơn, dùng với người ở bộ phận khác." },
    ],
    other_situations: [
      { situation_vi: "Hỏi tiến độ qua tin nhắn với bạn đồng nghiệp thân", ja: "データ、どんな{感|かん}じ？", vi: "Số liệu sao rồi?" },
    ],
    drills: [
      { prompt_vi: "Hỏi thăm phần số liệu một cách nhẹ nhàng", model_ja: "データのほうは、いかがですか。", hint_vi: "Dùng 〜のほうは." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{午後|ごご}には{送|おく}れると{思|おも}います。", npc_vi: "Chắc chiều chị gửi được.",
        options: [
          O("ありがとうございます。よろしくお{願|ねが}いします。", "Em cảm ơn chị. Nhờ chị ạ.", "best", "Ghi nhận và tin tưởng, không tạo thêm áp lực.", null),
          O("{午後|ごご}ですか。{遅|おそ}いですね。", "Chiều á. Muộn thế chị.", "poor", "Chê trách làm đồng nghiệp khó chịu; nếu cần gấp hãy nói rõ lý do.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "mtg-remind-overdue",
    category: "meeting",
    level_hint: "N3",
    title: "Nhắc đồng nghiệp đã quá hạn",
    context: "Phần tài liệu của anh Suzuki đáng lẽ phải gửi hôm qua nhưng Nguyễn chưa nhận được, trong khi cuộc họp sắp diễn ra.",
    goal: "Nhắc việc quá hạn một cách khéo, nói rõ vì sao cần gấp và thống nhất thời điểm mới.",
    characters: [
      { name: "グエン", role: "Nhân viên" },
      { name: "鈴木", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{鈴木|すずき}さん、{今|いま}ちょっといいですか。", "Anh Suzuki, anh rảnh chút không ạ?"),
      L("鈴木", "はい、{何|なん}ですか。", "Ừ, gì thế em?"),
      L("グエン", "{昨日|きのう}が{締|し}め{切|き}りだった{資料|しりょう}なんですが、まだ{届|とど}いていないようでして。", "Về tài liệu hạn hôm qua, hình như em vẫn chưa nhận được ạ."),
      L("鈴木", "あっ、すみません。すっかり{忘|わす}れていました。", "A, xin lỗi em. Anh quên khuấy mất."),
      L("グエン", "{明日|あした}の{会議|かいぎ}で{使|つか}うので、{今日|きょう}{中|じゅう}にいただけると{助|たす}かります。", "Vì mai họp cần dùng, anh gửi trong hôm nay thì em đỡ lắm ạ."),
      L("鈴木", "わかりました。{五時|ごじ}までに{必|かなら}ず{送|おく}ります。", "Anh biết rồi. Trước 5 giờ anh chắc chắn gửi."),
      L("グエン", "ありがとうございます。{難|むずか}しそうなら、{早|はや}めに{教|おし}えてください。", "Em cảm ơn anh. Nếu thấy khó thì anh báo em sớm nhé."),
    ],
    vocab_notes: [
      { term: "届く", reading: "とどく", meaning_vi: "đến nơi, nhận được" },
      { term: "すっかり", reading: "すっかり", meaning_vi: "hoàn toàn, sạch trơn" },
      { term: "今日中", reading: "きょうじゅう", meaning_vi: "trong hôm nay" },
      { term: "早めに", reading: "はやめに", meaning_vi: "sớm sớm, trước một chút" },
    ],
    grammar_notes: [
      { pattern: "〜ていないようでして", note_vi: "Nêu việc chưa nhận được như một nhận định nhẹ, chừa chỗ cho khả năng nhầm lẫn." },
      { pattern: "〜いただけると助かります", note_vi: "Nhờ vả bằng cách nói điều đó giúp ích cho mình, ít gây áp lực." },
    ],
    alternatives: [
      { ja: "{行|い}き{違|ちが}いでしたら{申|もう}し{訳|わけ}ありませんが、{資料|しりょう}のご{提出|ていしゅつ}をお{願|ねが}いできますでしょうか。", vi: "Nếu anh đã gửi rồi thì em xin lỗi, anh gửi giúp em tài liệu được không ạ?", nuance_vi: "Trang trọng, thường dùng trong email nhắc việc." },
    ],
    other_situations: [
      { situation_vi: "Nhắc lần hai khi vẫn chưa nhận được", ja: "{何度|なんど}もすみません。{資料|しりょう}の{件|けん}、{今|いま}の{状況|じょうきょう}を{教|おし}えてもらえますか。", vi: "Xin lỗi vì nhắc nhiều lần. Anh cho em biết tình hình tài liệu hiện giờ được không?" },
    ],
    drills: [
      { prompt_vi: "Nói khéo là tài liệu chưa đến", model_ja: "まだ{届|とど}いていないようでして。", hint_vi: "Dùng ようでして để giảm độ gay gắt." },
      { prompt_vi: "Nhờ gửi trong hôm nay", model_ja: "{今日|きょう}{中|じゅう}にいただけると{助|たす}かります。", hint_vi: "Dùng 〜と助かります." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "すみません、{忘|わす}れていました。", npc_vi: "Xin lỗi, anh quên mất.",
        options: [
          O("いえいえ。{今日|きょう}{中|じゅう}にいただけますか。", "Không sao ạ. Anh gửi trong hôm nay được không ạ?", "best", "Không trách móc và chốt ngay thời hạn mới.", null),
          O("またですか。{困|こま}るんですけど。", "Lại nữa hả anh. Phiền em quá.", "poor", "Trách móc làm căng thẳng quan hệ mà không giải quyết được việc.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
