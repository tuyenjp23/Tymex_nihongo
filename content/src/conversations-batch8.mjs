// Lô hội thoại 8 (phát triển IT) — TỰ BIÊN SOẠN BỞI AI, chưa được người bản ngữ rà soát.
// Các nhận xét về mức lịch sự là nguyên tắc phổ biến trong giao tiếp, không khẳng định là cách nói của "mọi người Nhật".
// Tên người/công ty trong bài là hư cấu. Được nối vào build-seed.mjs cùng các lô trước.
const L = (speaker, ja, vi) => ({ speaker, ja, vi });
const O = (ja, vi, fit, feedback_vi, next = null) => ({ ja, vi, fit, feedback_vi, next });

export const conversationsBatch8 = [
  {
    key: "it-review-comment",
    category: "it-dev",
    level_hint: "N3",
    title: "Góp ý nhẹ nhàng khi review pull request",
    context: "Ở ナカシマ, Sato review pull request của Nguyễn và thấy một hàm xử lý quá dài, khó đọc.",
    goal: "Khen trước, góp ý dạng đề xuất và để người viết code có quyền phản hồi.",
    characters: [
      { name: "佐藤", role: "Lập trình viên, người review" },
      { name: "グエン", role: "Lập trình viên" },
    ],
    politeness: "polite",
    lines: [
      L("佐藤", "グエンさん、プルリクエストを{見|み}ました。{全体的|ぜんたいてき}に{分|わ}かりやすく{書|か}けていますね。", "Nguyễn ơi, mình xem pull request rồi. Nhìn chung viết dễ hiểu đấy."),
      L("グエン", "ありがとうございます。{気|き}になるところはありましたか。", "Cảm ơn anh. Có chỗ nào anh thấy cần xem lại không ạ?"),
      L("佐藤", "{一|ひと}つだけ。この{関数|かんすう}は{少|すこ}し{長|なが}いので、{分|わ}けたほうがいいかもしれません。", "Chỉ một chỗ thôi. Hàm này hơi dài, có lẽ nên tách ra."),
      L("グエン", "{確|たし}かにそうですね。{入力|にゅうりょく}チェックの{部分|ぶぶん}を{別|べつ}の{関数|かんすう}にするのはどうでしょうか。", "Đúng là vậy ạ. Tách phần kiểm tra đầu vào thành hàm riêng thì sao anh?"),
      L("佐藤", "いいと{思|おも}います。テストも{書|か}きやすくなりそうです。", "Mình thấy ổn. Viết test chắc cũng dễ hơn."),
      L("佐藤", "{急|いそ}ぎではないので、{明日|あした}までに{直|なお}してもらえれば{大丈夫|だいじょうぶ}です。", "Không gấp đâu, em sửa trước ngày mai là được."),
      L("グエン", "{承知|しょうち}しました。{直|なお}したら、もう{一度|いちど}レビューをお{願|ねが}いします。", "Em hiểu rồi. Sửa xong em nhờ anh review lại nhé."),
    ],
    vocab_notes: [
      { term: "全体的に", reading: "ぜんたいてきに", meaning_vi: "nhìn chung, xét tổng thể" },
      { term: "関数", reading: "かんすう", meaning_vi: "hàm (lập trình)" },
      { term: "入力チェック", reading: "にゅうりょくチェック", meaning_vi: "kiểm tra dữ liệu đầu vào" },
    ],
    grammar_notes: [
      { pattern: "〜たほうがいいかもしれません", note_vi: "Góp ý mềm mại: 'có lẽ nên...', không áp đặt." },
      { pattern: "〜てもらえれば大丈夫です", note_vi: "Nói thời hạn mong muốn một cách nhẹ nhàng." },
    ],
    alternatives: [
      { ja: "ここは{好|この}みの{問題|もんだい}かもしれませんが、{名前|なまえ}をもう{少|すこ}し{具体的|ぐたいてき}にしてはどうですか。", vi: "Chỗ này có thể do sở thích, nhưng đặt tên cụ thể hơn một chút thì sao?", nuance_vi: "Dùng cho góp ý nhỏ, không bắt buộc sửa." },
    ],
    other_situations: [
      { situation_vi: "Chấp thuận pull request", ja: "{問題|もんだい}ないので、このままマージしてください。", vi: "Không có vấn đề gì, cứ merge luôn nhé." },
    ],
    drills: [
      { prompt_vi: "Góp ý nên tách hàm một cách nhẹ nhàng", model_ja: "この{関数|かんすう}は{分|わ}けたほうがいいかもしれません。", hint_vi: "Dùng 〜かもしれません để giảm độ gắt." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{気|き}になるところはありましたか。", npc_vi: "Có chỗ nào cần xem lại không ạ?",
        options: [
          O("よく{書|か}けていますが、ここは{分|わ}けたほうが{読|よ}みやすいと{思|おも}います。", "Viết tốt đấy, nhưng mình nghĩ chỗ này tách ra sẽ dễ đọc hơn.", "best", "Khen trước rồi góp ý kèm lý do, người nghe dễ tiếp nhận.", null),
          O("これはひどいですね。{全部|ぜんぶ}{書|か}き{直|なお}してください。", "Cái này tệ quá. Viết lại hết đi.", "poor", "Phê phán nặng nề, không chỉ ra chỗ nào và vì sao.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-review-reply",
    category: "it-dev",
    level_hint: "N4",
    title: "Trả lời góp ý review và hứa sửa",
    context: "Trưởng nhóm Tanaka chỉ ra rằng code của Nguyễn chưa xử lý trường hợp dữ liệu rỗng.",
    goal: "Cảm ơn góp ý, thừa nhận thiếu sót và nói rõ sẽ sửa gì, khi nào xong.",
    characters: [
      { name: "田中", role: "Trưởng nhóm" },
      { name: "グエン", role: "Lập trình viên" },
    ],
    politeness: "polite",
    lines: [
      L("田中", "グエンさん、データが{空|から}の{場合|ばあい}の{処理|しょり}がないようです。", "Nguyễn, hình như chưa có xử lý cho trường hợp dữ liệu rỗng."),
      L("グエン", "ご{指摘|してき}ありがとうございます。{考|かんが}えていませんでした。", "Cảm ơn anh đã chỉ ra. Em chưa nghĩ tới ạ."),
      L("田中", "このままだと、{画面|がめん}にエラーが{出|で}るかもしれませんね。", "Cứ để thế này thì màn hình có thể báo lỗi đấy."),
      L("グエン", "はい。{空|から}の{場合|ばあい}はメッセージを{表示|ひょうじ}するように{直|なお}します。", "Vâng. Em sẽ sửa để khi rỗng thì hiện thông báo."),
      L("田中", "テストも{追加|ついか}しておいてください。", "Thêm cả test nữa nhé."),
      L("グエン", "わかりました。{今日|きょう}の{夕方|ゆうがた}までに{修正|しゅうせい}して、プッシュします。", "Em rõ rồi. Trước chiều nay em sẽ sửa và push lên."),
    ],
    vocab_notes: [
      { term: "指摘", reading: "してき", meaning_vi: "sự chỉ ra (lỗi, thiếu sót)" },
      { term: "処理", reading: "しょり", meaning_vi: "xử lý" },
      { term: "修正", reading: "しゅうせい", meaning_vi: "chỉnh sửa" },
      { term: "表示", reading: "ひょうじ", meaning_vi: "hiển thị" },
    ],
    grammar_notes: [
      { pattern: "〜ように直します", note_vi: "Nói sẽ sửa để đạt được trạng thái nào đó." },
      { pattern: "〜ておいてください", note_vi: "Nhờ chuẩn bị, làm sẵn một việc." },
    ],
    alternatives: [
      { ja: "{確認|かくにん}{不足|ぶそく}でした。すぐに{対応|たいおう}いたします。", vi: "Do em kiểm tra chưa kỹ. Em sẽ xử lý ngay.", nuance_vi: "Trang trọng hơn, nhận trách nhiệm rõ ràng." },
    ],
    other_situations: [
      { situation_vi: "Giải thích lý do chọn cách viết hiện tại", ja: "{処理|しょり}の{速|はや}さを{考|かんが}えて、この{書|か}き{方|かた}にしました。いかがでしょうか。", vi: "Em cân nhắc tốc độ xử lý nên viết thế này. Anh thấy sao ạ?" },
    ],
    drills: [
      { prompt_vi: "Cảm ơn góp ý và nói sẽ sửa", model_ja: "ご{指摘|してき}ありがとうございます。すぐに{直|なお}します。", hint_vi: "Cảm ơn trước, cam kết sau." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "データが{空|から}の{場合|ばあい}の{処理|しょり}がないようです。", npc_vi: "Hình như chưa xử lý trường hợp dữ liệu rỗng.",
        options: [
          O("ご{指摘|してき}ありがとうございます。{今日|きょう}{中|じゅう}に{直|なお}します。", "Cảm ơn anh đã chỉ ra. Em sẽ sửa trong hôm nay.", "best", "Cảm ơn và đưa ra thời hạn cụ thể.", null),
          O("そんなデータは{来|こ}ないと{思|おも}います。", "Em nghĩ sẽ không có dữ liệu kiểu đó đâu.", "poor", "Gạt góp ý đi mà không kiểm chứng.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-bug-report",
    category: "it-dev",
    level_hint: "N3",
    title: "Báo bug kèm bước tái hiện",
    context: "Khi test, Nguyễn phát hiện màn hình đăng nhập bị đơ và báo cho Suzuki, người phụ trách chức năng đó.",
    goal: "Báo lỗi ngắn gọn gồm môi trường, các bước tái hiện, kết quả và mức thường xuyên.",
    characters: [
      { name: "グエン", role: "Kiểm thử viên" },
      { name: "鈴木", role: "Lập trình viên" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{鈴木|すずき}さん、ログイン{画面|がめん}でバグを{見|み}つけたので、{報告|ほうこく}します。", "Anh Suzuki, em phát hiện bug ở màn hình đăng nhập nên báo anh ạ."),
      L("鈴木", "はい。どの{環境|かんきょう}で{起|お}きましたか。", "Ừ. Xảy ra ở môi trường nào?"),
      L("グエン", "テスト{環境|かんきょう}で、ブラウザはChromeの{最新版|さいしんばん}です。", "Ở môi trường test, trình duyệt là Chrome bản mới nhất ạ."),
      L("グエン", "パスワードを{空|から}のまま、ログインボタンを{二回|にかい}{押|お}すと、{画面|がめん}が{固|かた}まります。", "Để trống mật khẩu rồi bấm nút đăng nhập hai lần thì màn hình bị đơ."),
      L("鈴木", "{毎回|まいかい}{起|お}きますか。", "Lần nào cũng bị à?"),
      L("グエン", "はい、{五回|ごかい}{試|ため}して{五回|ごかい}とも{再現|さいげん}しました。チケットに{画面|がめん}の{録画|ろくが}も{添付|てんぷ}してあります。", "Vâng, em thử 5 lần thì cả 5 lần đều tái hiện. Em cũng đính kèm video quay màn hình vào ticket rồi ạ."),
      L("鈴木", "{助|たす}かります。{午後|ごご}から{調|しら}べます。", "Tốt quá. Chiều nay anh sẽ kiểm tra."),
    ],
    vocab_notes: [
      { term: "環境", reading: "かんきょう", meaning_vi: "môi trường" },
      { term: "再現", reading: "さいげん", meaning_vi: "tái hiện (lỗi)" },
      { term: "固まる", reading: "かたまる", meaning_vi: "bị đơ, treo" },
      { term: "添付", reading: "てんぷ", meaning_vi: "đính kèm" },
    ],
    grammar_notes: [
      { pattern: "〜まま", note_vi: "Giữ nguyên trạng thái rồi làm việc khác." },
      { pattern: "〜てあります", note_vi: "Việc đã được ai đó làm sẵn và trạng thái còn đó." },
    ],
    alternatives: [
      { ja: "{再現|さいげん}{手順|てじゅん}はチケットにまとめましたので、ご{確認|かくにん}ください。", vi: "Tôi đã tổng hợp các bước tái hiện trong ticket, anh xem giúp nhé.", nuance_vi: "Dùng khi báo qua chat, chi tiết nằm ở ticket." },
    ],
    other_situations: [
      { situation_vi: "Lỗi thỉnh thoảng mới xảy ra", ja: "たまにしか{起|お}きないので、{条件|じょうけん}はまだ{分|わ}かりません。", vi: "Lỗi chỉ thỉnh thoảng xảy ra nên chưa rõ điều kiện." },
    ],
    drills: [
      { prompt_vi: "Nói bấm nút hai lần thì màn hình đơ", model_ja: "ボタンを{二回|にかい}{押|お}すと、{画面|がめん}が{固|かた}まります。", hint_vi: "Dùng 〜と cho kết quả tất yếu." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "どんなバグですか。", npc_vi: "Bug thế nào vậy?",
        options: [
          O("テスト{環境|かんきょう}で、ボタンを{二回|にかい}{押|お}すと{画面|がめん}が{固|かた}まります。", "Ở môi trường test, bấm nút hai lần thì màn hình bị đơ.", "best", "Nêu đủ môi trường, thao tác và hiện tượng.", null),
          O("なんか{動|うご}かないです。", "Nó cứ không chạy sao đó.", "poor", "Quá mơ hồ, người sửa không thể tái hiện.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-bug-inquiry",
    category: "it-dev",
    level_hint: "N2",
    title: "Hỏi thêm thông tin khi nhận báo lỗi",
    context: "Bộ phận kinh doanh báo rằng không xuất được file, nhưng thông tin quá ít nên Nguyễn gọi hỏi lại Takahashi.",
    goal: "Cảm ơn người báo, hỏi lần lượt thời điểm, thao tác, thông báo lỗi mà không đổ lỗi cho người dùng.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "高橋", role: "Nhân viên kinh doanh" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{高橋|たかはし}さん、ファイルが{出力|しゅつりょく}できない{件|けん}、ご{連絡|れんらく}ありがとうございます。", "Anh Takahashi, cảm ơn anh đã báo về việc không xuất được file."),
      L("グエン", "{原因|げんいん}を{調|しら}べるために、いくつか{伺|うかが}ってもよろしいでしょうか。", "Để tìm nguyên nhân, tôi xin hỏi anh vài điều được không ạ?"),
      L("高橋", "はい、どうぞ。{急|いそ}ぎで{見積書|みつもりしょ}を{出|だ}したいんです。", "Vâng, anh cứ hỏi. Tôi đang cần xuất bảng báo giá gấp."),
      L("グエン", "エラーメッセージは{表示|ひょうじ}されましたか。{差|さ}し{支|つか}えなければ、スクリーンショットをいただけると{助|たす}かります。", "Có hiện thông báo lỗi không ạ? Nếu tiện, anh gửi giúp tôi ảnh chụp màn hình thì tốt quá."),
      L("高橋", "「タイムアウトしました」と{出|で}ました。{後|あと}で{画像|がぞう}を{送|おく}ります。", "Nó báo 'Đã hết thời gian chờ'. Lát nữa tôi gửi ảnh."),
      L("グエン", "ちなみに、{対象|たいしょう}のデータは{何件|なんけん}ぐらいでしょうか。", "Tiện thể, dữ liệu cần xuất khoảng bao nhiêu dòng ạ?"),
      L("高橋", "{一年分|いちねんぶん}なので、かなり{多|おお}いと{思|おも}います。", "Dữ liệu cả một năm nên tôi nghĩ là khá nhiều."),
      L("グエン", "{承知|しょうち}しました。お{急|いそ}ぎでしたら、まず{期間|きかん}を{分|わ}けて{出力|しゅつりょく}していただけますか。", "Tôi hiểu rồi. Nếu gấp thì trước mắt anh chia khoảng thời gian ra để xuất được không ạ?"),
    ],
    vocab_notes: [
      { term: "出力", reading: "しゅつりょく", meaning_vi: "xuất (file, dữ liệu)" },
      { term: "原因", reading: "げんいん", meaning_vi: "nguyên nhân" },
      { term: "差し支えなければ", reading: "さしつかえなければ", meaning_vi: "nếu không phiền" },
      { term: "見積書", reading: "みつもりしょ", meaning_vi: "bảng báo giá" },
    ],
    grammar_notes: [
      { pattern: "〜てもよろしいでしょうか", note_vi: "Xin phép một cách lịch sự trước khi hỏi." },
      { pattern: "〜ていただけると助かります", note_vi: "Nhờ vả mềm mại, không ép buộc." },
    ],
    alternatives: [
      { ja: "{発生|はっせい}した{日時|にちじ}と{操作|そうさ}{内容|ないよう}を{教|おし}えていただけますでしょうか。", vi: "Anh cho tôi biết thời điểm xảy ra và đã thao tác những gì ạ?", nuance_vi: "Trang trọng, hợp khi viết email hỏi lại." },
    ],
    other_situations: [
      { situation_vi: "Báo lại là không tái hiện được", ja: "こちらでは{再現|さいげん}できませんでした。もう{一度|いちど}{操作|そうさ}を{確認|かくにん}させてください。", vi: "Phía tôi chưa tái hiện được. Cho tôi xác nhận lại thao tác một lần nữa." },
    ],
    drills: [
      { prompt_vi: "Xin phép hỏi vài điều", model_ja: "いくつか{伺|うかが}ってもよろしいでしょうか。", hint_vi: "Dùng 伺う thay cho 聞く." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "ファイルが{出|で}ないんですけど。", npc_vi: "File không xuất ra được.",
        options: [
          O("ご{不便|ふべん}をおかけしています。エラーの{内容|ないよう}を{教|おし}えていただけますか。", "Xin lỗi vì sự bất tiện. Anh cho tôi biết nội dung lỗi được không ạ?", "best", "Tiếp nhận rồi hỏi thông tin cụ thể.", null),
          O("{操作|そうさ}を{間違|まちが}えたんじゃないですか。", "Chắc anh thao tác sai chứ gì?", "poor", "Đổ lỗi cho người báo khi chưa kiểm tra.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-sprint-estimate",
    category: "it-dev",
    level_hint: "N3",
    title: "Ước lượng công việc trong sprint",
    context: "Buổi lập kế hoạch sprint, trưởng nhóm Tanaka hỏi Nguyễn ước lượng cho chức năng tìm kiếm.",
    goal: "Đưa ra ước lượng kèm căn cứ và nêu phần còn chưa chắc chắn.",
    characters: [
      { name: "田中", role: "Trưởng nhóm" },
      { name: "グエン", role: "Lập trình viên" },
    ],
    politeness: "polite",
    lines: [
      L("田中", "{次|つぎ}は{検索|けんさく}{機能|きのう}のチケットです。グエンさん、どのくらいかかりそうですか。", "Tiếp theo là ticket chức năng tìm kiếm. Nguyễn, chắc mất khoảng bao lâu?"),
      L("グエン", "{画面|がめん}とAPIを{合|あ}わせて、{三日|みっか}ぐらいだと{思|おも}います。", "Gộp cả màn hình và API thì em nghĩ khoảng 3 ngày ạ."),
      L("田中", "テストの{時間|じかん}も{入|はい}っていますか。", "Đã tính thời gian test chưa?"),
      L("グエン", "いいえ、テストを{入|い}れると{四日|よっか}になります。", "Chưa ạ, tính cả test thì thành 4 ngày."),
      L("グエン", "ただ、{古|ふる}いデータの{扱|あつか}いがまだ{分|わ}からないので、{少|すこ}し{不安|ふあん}があります。", "Nhưng em còn chưa rõ cách xử lý dữ liệu cũ nên hơi lo."),
      L("田中", "では、{最初|さいしょ}の{半日|はんにち}で{調査|ちょうさ}してから、もう{一度|いちど}{見積|みつ}もりましょう。", "Vậy dành nửa ngày đầu khảo sát rồi ước lượng lại nhé."),
      L("グエン", "はい、{調|しら}べた{結果|けっか}は{明日|あした}のスタンドアップで{共有|きょうゆう}します。", "Vâng, kết quả khảo sát em sẽ chia sẻ ở stand-up ngày mai."),
    ],
    vocab_notes: [
      { term: "見積もる", reading: "みつもる", meaning_vi: "ước lượng" },
      { term: "調査", reading: "ちょうさ", meaning_vi: "khảo sát, điều tra" },
      { term: "扱い", reading: "あつかい", meaning_vi: "cách xử lý, cách đối xử" },
      { term: "共有", reading: "きょうゆう", meaning_vi: "chia sẻ" },
    ],
    grammar_notes: [
      { pattern: "〜そうですか（かかりそう）", note_vi: "Hỏi dự đoán: 'có vẻ sẽ mất...'." },
      { pattern: "〜てから", note_vi: "Làm xong việc này rồi mới làm việc kia." },
    ],
    alternatives: [
      { ja: "{調査|ちょうさ}{次第|しだい}で{変|か}わりますが、{今|いま}のところ{四日|よっか}の{見込|みこ}みです。", vi: "Còn tùy kết quả khảo sát, nhưng hiện tại em dự kiến 4 ngày.", nuance_vi: "Nói rõ ước lượng có điều kiện." },
    ],
    other_situations: [
      { situation_vi: "Xin thêm thời gian trước khi ước lượng", ja: "{仕様|しよう}を{確認|かくにん}してから、お{答|こた}えしてもいいですか。", vi: "Em xác nhận đặc tả xong rồi trả lời được không ạ?" },
    ],
    drills: [
      { prompt_vi: "Nói ước lượng khoảng 3 ngày", model_ja: "{三日|みっか}ぐらいかかると{思|おも}います。", hint_vi: "Thêm ぐらい và と思います." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "このチケット、どのくらいかかりそうですか。", npc_vi: "Ticket này chắc mất bao lâu?",
        options: [
          O("テストを{含|ふく}めて{四日|よっか}ぐらいです。{不明|ふめい}な{点|てん}は{今日|きょう}{調|しら}べます。", "Khoảng 4 ngày gồm cả test. Phần chưa rõ em sẽ tìm hiểu hôm nay.", "best", "Có con số, phạm vi và cách xử lý điểm chưa rõ.", null),
          O("やってみないと{分|わ}かりません。", "Chưa làm thử thì không biết ạ.", "poor", "Không đưa ra căn cứ nào để nhóm lập kế hoạch.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-sprint-carryover",
    category: "it-dev",
    level_hint: "N2",
    title: "Đề xuất chuyển việc sang sprint sau",
    context: "Còn hai ngày là hết sprint, Nguyễn thấy chức năng thông báo không kịp và trao đổi với trưởng nhóm Tanaka.",
    goal: "Báo sớm việc không kịp, nêu lý do, phần làm được và phương án chuyển phần còn lại.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{今|いま}のスプリントの{件|けん}でご{相談|そうだん}があります。", "Anh Tanaka, em muốn trao đổi về sprint hiện tại ạ."),
      L("グエン", "{通知|つうち}{機能|きのう}ですが、このままだと{期限内|きげんない}に{終|お}わらない{見込|みこ}みです。", "Về chức năng thông báo, với tình hình này dự kiến không xong đúng hạn."),
      L("田中", "そうですか。{何|なに}に{時間|じかん}がかかっていますか。", "Vậy à. Đang mất thời gian ở đâu?"),
      L("グエン", "{外部|がいぶ}サービスとの{接続|せつぞく}で、{想定|そうてい}していなかったエラーが{出|で}ています。", "Phần kết nối với dịch vụ bên ngoài phát sinh lỗi ngoài dự tính."),
      L("グエン", "{画面|がめん}の{表示|ひょうじ}までは{今回|こんかい}リリースして、メール{送信|そうしん}は{次|つぎ}のスプリントに{回|まわ}すのはいかがでしょうか。", "Lần này mình release đến phần hiển thị trên màn hình, còn gửi email chuyển sang sprint sau, anh thấy sao ạ?"),
      L("田中", "{分|わ}かりました。PMには{私|わたし}から{説明|せつめい}しておきます。", "Được. Anh sẽ giải thích với PM."),
      L("グエン", "ありがとうございます。{残|のこ}りの{作業|さぎょう}はチケットに{分|わ}けて{整理|せいり}しておきます。", "Em cảm ơn anh. Phần việc còn lại em sẽ tách ticket và sắp xếp sẵn."),
    ],
    vocab_notes: [
      { term: "見込み", reading: "みこみ", meaning_vi: "dự kiến, triển vọng" },
      { term: "想定", reading: "そうてい", meaning_vi: "giả định, dự tính" },
      { term: "接続", reading: "せつぞく", meaning_vi: "kết nối" },
      { term: "回す", reading: "まわす", meaning_vi: "chuyển (việc) sang lúc khác hoặc người khác" },
    ],
    grammar_notes: [
      { pattern: "〜のはいかがでしょうか", note_vi: "Đề xuất phương án một cách lịch sự." },
      { pattern: "このままだと〜", note_vi: "Cảnh báo kết quả nếu tình hình không đổi." },
    ],
    alternatives: [
      { ja: "{大変|たいへん}{申|もう}し{訳|わけ}ないのですが、{一部|いちぶ}を{次回|じかい}に{延期|えんき}させていただけないでしょうか。", vi: "Thật xin lỗi, cho em hoãn một phần sang đợt sau được không ạ?", nuance_vi: "Rất trang trọng, dùng khi xin phép PM hoặc khách." },
    ],
    other_situations: [
      { situation_vi: "Xin đồng nghiệp chia việc", ja: "{手|て}が{空|あ}いていたら、テストの{部分|ぶぶん}をお{願|ねが}いできませんか。", vi: "Nếu rảnh tay, bạn làm giúp phần test được không?" },
    ],
    drills: [
      { prompt_vi: "Báo dự kiến không kịp hạn", model_ja: "このままだと{期限内|きげんない}に{終|お}わらない{見込|みこ}みです。", hint_vi: "Dùng 見込みです để báo dự kiến." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{通知|つうち}{機能|きのう}は{間|ま}に{合|あ}いそうですか。", npc_vi: "Chức năng thông báo kịp không?",
        options: [
          O("{難|むずか}しそうです。{表示|ひょうじ}だけ{先|さき}に{出|だ}して、{残|のこ}りは{次|つぎ}に{回|まわ}したいです。", "Có vẻ khó ạ. Em muốn đưa phần hiển thị ra trước, phần còn lại chuyển sang đợt sau.", "best", "Trả lời thật và kèm phương án cụ thể.", null),
          O("たぶん{大丈夫|だいじょうぶ}です。", "Chắc là ổn ạ.", "poor", "Biết khó mà vẫn nói ổn khiến nhóm không kịp điều chỉnh.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-standup-daily",
    category: "it-dev",
    level_hint: "N4",
    title: "Báo cáo ở buổi stand-up",
    context: "Buổi họp đứng buổi sáng của nhóm phát triển, Nguyễn báo tiến độ cho trưởng nhóm Suzuki.",
    goal: "Nói gọn việc hôm qua, việc hôm nay và có bị chặn hay không.",
    characters: [
      { name: "鈴木", role: "Trưởng nhóm" },
      { name: "グエン", role: "Lập trình viên" },
    ],
    politeness: "polite",
    lines: [
      L("鈴木", "では、{次|つぎ}はグエンさん、お{願|ねが}いします。", "Rồi, tiếp theo đến Nguyễn."),
      L("グエン", "はい。{昨日|きのう}はログイン{画面|がめん}のバグを{直|なお}して、プルリクエストを{出|だ}しました。", "Vâng. Hôm qua em sửa bug màn hình đăng nhập và đã tạo pull request."),
      L("グエン", "{今日|きょう}は{会員|かいいん}{情報|じょうほう}の{画面|がめん}を{作|つく}る{予定|よてい}です。", "Hôm nay em định làm màn hình thông tin thành viên."),
      L("鈴木", "{何|なに}か{困|こま}っていることはありますか。", "Có đang vướng gì không?"),
      L("グエン", "{今|いま}のところ、ブロックはありません。", "Hiện tại em không bị chặn gì ạ."),
      L("鈴木", "{分|わ}かりました。レビューは{午前中|ごぜんちゅう}に{見|み}ておきます。", "Được. Anh sẽ xem review trong buổi sáng."),
      L("グエン", "よろしくお{願|ねが}いします。", "Em nhờ anh ạ."),
    ],
    vocab_notes: [
      { term: "予定", reading: "よてい", meaning_vi: "dự định, kế hoạch" },
      { term: "会員情報", reading: "かいいんじょうほう", meaning_vi: "thông tin thành viên" },
      { term: "午前中", reading: "ごぜんちゅう", meaning_vi: "trong buổi sáng" },
    ],
    grammar_notes: [
      { pattern: "〜予定です", note_vi: "Nói kế hoạch đã định." },
      { pattern: "今のところ〜", note_vi: "Tính đến lúc này thì..., sau có thể thay đổi." },
    ],
    alternatives: [
      { ja: "{昨日|きのう}の{作業|さぎょう}は{完了|かんりょう}しました。{本日|ほんじつ}はテストを{進|すす}めます。", vi: "Việc hôm qua đã hoàn tất. Hôm nay em làm tiếp phần test.", nuance_vi: "Ngắn gọn, hơi trang trọng." },
    ],
    other_situations: [
      { situation_vi: "Việc hôm qua chưa xong", ja: "{昨日|きのう}の{作業|さぎょう}が{少|すこ}し{残|のこ}っているので、{午前|ごぜん}に{終|お}わらせます。", vi: "Việc hôm qua còn sót một chút, em sẽ làm xong trong buổi sáng." },
    ],
    drills: [
      { prompt_vi: "Nói kế hoạch hôm nay là viết test", model_ja: "{今日|きょう}はテストを{書|か}く{予定|よてい}です。", hint_vi: "Động từ thể từ điển + 予定です." },
      { prompt_vi: "Nói hiện không bị chặn", model_ja: "{今|いま}のところ、{問題|もんだい}ありません。", hint_vi: "Mở đầu bằng 今のところ." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今日|きょう}の{予定|よてい}を{教|おし}えてください。", npc_vi: "Cho anh biết kế hoạch hôm nay.",
        options: [
          O("{会員|かいいん}{情報|じょうほう}の{画面|がめん}を{作|つく}ります。ブロックはありません。", "Em làm màn hình thông tin thành viên. Không bị chặn gì ạ.", "best", "Ngắn, rõ và đủ ý của stand-up.", null),
          O("いろいろやります。", "Em làm nhiều thứ lắm ạ.", "poor", "Không ai biết được tiến độ thực tế.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-standup-blocker",
    category: "it-dev",
    level_hint: "N3",
    title: "Nhờ đồng nghiệp gỡ việc đang bị chặn",
    context: "Sau stand-up, Nguyễn chưa có quyền truy cập cơ sở dữ liệu test nên nhờ đồng nghiệp Kobayashi hỗ trợ.",
    goal: "Nói mình đang bị chặn ở đâu, đã thử gì và hẹn thời gian nhờ giúp.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "小林", role: "Đồng nghiệp" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{小林|こばやし}さん、スタンドアップの{後|あと}で{少|すこ}しいいですか。", "Anh Kobayashi, sau stand-up anh có chút thời gian không ạ?"),
      L("小林", "いいですよ。さっき{言|い}っていたブロックの{件|けん}ですか。", "Được. Chuyện bị chặn em nói lúc nãy à?"),
      L("グエン", "はい。テスト{用|よう}のデータベースに{接続|せつぞく}できなくて、{作業|さぎょう}が{止|と}まっています。", "Vâng. Em không kết nối được vào cơ sở dữ liệu test nên công việc đang đứng lại."),
      L("グエン", "{設定|せってい}ファイルは{確認|かくにん}したんですが、{原因|げんいん}が{分|わ}かりませんでした。", "Em đã kiểm tra file cấu hình mà vẫn không ra nguyên nhân."),
      L("小林", "たぶん{権限|けんげん}がまだないんだと{思|おも}います。{申請|しんせい}しましたか。", "Chắc là em chưa có quyền. Đã xin cấp chưa?"),
      L("グエン", "いいえ、まだです。{申請|しんせい}の{方法|ほうほう}を{教|おし}えてもらえませんか。", "Chưa ạ. Anh chỉ em cách xin được không?"),
      L("小林", "いいですよ。{十一時|じゅういちじ}から{一緒|いっしょ}にやりましょう。", "Được. 11 giờ mình cùng làm nhé."),
      L("グエン", "{助|たす}かります。それまでは{別|べつ}のチケットを{進|すす}めておきます。", "May quá ạ. Trong lúc đó em làm trước ticket khác."),
    ],
    vocab_notes: [
      { term: "権限", reading: "けんげん", meaning_vi: "quyền hạn (truy cập)" },
      { term: "申請", reading: "しんせい", meaning_vi: "đăng ký, xin cấp" },
      { term: "設定ファイル", reading: "せっていファイル", meaning_vi: "file cấu hình" },
    ],
    grammar_notes: [
      { pattern: "〜てもらえませんか", note_vi: "Nhờ đồng nghiệp giúp, lịch sự vừa phải." },
      { pattern: "〜んだと思います", note_vi: "Đưa ra phỏng đoán về nguyên nhân." },
    ],
    alternatives: [
      { ja: "お{忙|いそが}しいところすみません。{十分|じゅっぷん}ほど{相談|そうだん}に{乗|の}っていただけませんか。", vi: "Xin lỗi lúc anh đang bận. Anh dành khoảng 10 phút tư vấn giúp em được không ạ?", nuance_vi: "Lịch sự hơn, nêu rõ thời lượng cần." },
    ],
    other_situations: [
      { situation_vi: "Báo đã gỡ được vướng mắc", ja: "おかげさまで{接続|せつぞく}できました。ありがとうございました。", vi: "Nhờ anh mà em kết nối được rồi. Cảm ơn anh." },
    ],
    drills: [
      { prompt_vi: "Nói không kết nối được nên việc bị dừng", model_ja: "データベースに{接続|せつぞく}できなくて、{作業|さぎょう}が{止|と}まっています。", hint_vi: "Dùng 〜なくて để nêu nguyên nhân." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "ブロックの{件|けん}、どうしましたか。", npc_vi: "Chuyện bị chặn thế nào vậy?",
        options: [
          O("データベースに{接続|せつぞく}できません。{設定|せってい}は{確認|かくにん}しました。{見|み}てもらえませんか。", "Em không kết nối được cơ sở dữ liệu. Cấu hình em kiểm tra rồi. Anh xem giúp được không?", "best", "Nêu vấn đề, việc đã thử và lời nhờ cụ thể.", null),
          O("{全部|ぜんぶ}やってもらえますか。", "Anh làm hết giúp em được không?", "poor", "Đẩy toàn bộ việc cho người khác, không nêu đã thử gì.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-deploy-check",
    category: "it-dev",
    level_hint: "N2",
    title: "Xác nhận lịch deploy và kiểm tra trước khi đưa lên",
    context: "Chiều trước ngày phát hành, Nguyễn xác nhận với trưởng nhóm Tanaka lịch deploy lên môi trường thật.",
    goal: "Xác nhận giờ deploy, rà các mục kiểm tra và chốt cách quay lui nếu có lỗi.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "田中", role: "Trưởng nhóm" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{田中|たなか}さん、{明日|あした}のリリースについて{確認|かくにん}させてください。", "Anh Tanaka, cho em xác nhận về đợt release ngày mai ạ."),
      L("グエン", "{本番|ほんばん}へのデプロイは、{夜|よる}{十時|じゅうじ}{開始|かいし}で{変|か}わりないでしょうか。", "Deploy lên môi trường thật vẫn bắt đầu lúc 10 giờ tối phải không ạ?"),
      L("田中", "はい、{変更|へんこう}ありません。テストはすべて{通|とお}りましたか。", "Ừ, không đổi. Test qua hết chưa?"),
      L("グエン", "ステージングで{確認|かくにん}{済|ず}みです。マージも{今日|きょう}{中|じゅう}に{完了|かんりょう}します。", "Em đã kiểm tra trên staging. Merge cũng sẽ xong trong hôm nay."),
      L("田中", "データベースのバックアップと、{切|き}り{戻|もど}しの{手順|てじゅん}は？", "Còn backup cơ sở dữ liệu và quy trình rollback thì sao?"),
      L("グエン", "バックアップは{作業前|さぎょうまえ}に{取|と}ります。{問題|もんだい}があれば、{前|まえ}のバージョンに{戻|もど}せるようにしてあります。", "Backup em sẽ lấy trước khi thao tác. Nếu có vấn đề thì đã chuẩn bị để quay về phiên bản trước."),
      L("田中", "では、{開始|かいし}の{前|まえ}に{運用|うんよう}チームにも{一言|ひとこと}{連絡|れんらく}してください。", "Vậy trước khi bắt đầu nhớ báo đội vận hành một tiếng."),
      L("グエン", "{承知|しょうち}しました。チェックリストも{共有|きょうゆう}しておきます。", "Em rõ rồi. Em sẽ chia sẻ cả checklist."),
    ],
    vocab_notes: [
      { term: "本番", reading: "ほんばん", meaning_vi: "môi trường thật (production)" },
      { term: "切り戻し", reading: "きりもどし", meaning_vi: "quay lui phiên bản (rollback)" },
      { term: "確認済み", reading: "かくにんずみ", meaning_vi: "đã xác nhận xong" },
      { term: "運用", reading: "うんよう", meaning_vi: "vận hành" },
    ],
    grammar_notes: [
      { pattern: "〜させてください", note_vi: "Xin phép được làm gì, ở đây là xác nhận." },
      { pattern: "〜ようにしてあります", note_vi: "Đã chuẩn bị sẵn để đạt được khả năng nào đó." },
    ],
    alternatives: [
      { ja: "リリース{作業|さぎょう}の{前|まえ}に、{最終|さいしゅう}{確認|かくにん}をお{願|ねが}いできますでしょうか。", vi: "Trước khi release, anh kiểm tra lần cuối giúp em được không ạ?", nuance_vi: "Trang trọng, xin người có thẩm quyền duyệt." },
    ],
    other_situations: [
      { situation_vi: "Đề nghị hoãn deploy", ja: "テストで{不具合|ふぐあい}が{出|で}たため、リリースを{一日|いちにち}{延期|えんき}したいです。", vi: "Vì test phát sinh lỗi nên em muốn hoãn release một ngày." },
    ],
    drills: [
      { prompt_vi: "Xác nhận giờ deploy không đổi", model_ja: "デプロイは{十時|じゅうじ}{開始|かいし}で{変|か}わりないでしょうか。", hint_vi: "Dùng 〜で変わりないでしょうか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "テストはすべて{通|とお}りましたか。", npc_vi: "Test qua hết chưa?",
        options: [
          O("はい、ステージングで{確認|かくにん}{済|ず}みです。{結果|けっか}も{共有|きょうゆう}してあります。", "Vâng, đã kiểm tra trên staging. Kết quả em cũng chia sẻ rồi ạ.", "best", "Trả lời rõ kiểm tra ở đâu và bằng chứng.", null),
          O("たぶん{通|とお}ったと{思|おも}います。", "Em nghĩ chắc là qua rồi.", "poor", "Trước khi lên môi trường thật không được trả lời phỏng đoán.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-deploy-done",
    category: "it-dev",
    level_hint: "N3",
    title: "Báo đã deploy xong và theo dõi lỗi",
    context: "Tối ngày phát hành, Nguyễn vừa deploy xong và báo cho Yoshida ở đội vận hành.",
    goal: "Báo kết quả deploy, những gì đã kiểm tra và kế hoạch theo dõi sau đó.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "吉田", role: "Đội vận hành" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{吉田|よしだ}さん、お{疲|つか}れ{様|さま}です。{先|さき}ほどデプロイが{完了|かんりょう}しました。", "Anh Yoshida, anh vất vả rồi. Deploy vừa hoàn tất ạ."),
      L("吉田", "お{疲|つか}れ{様|さま}です。{動作|どうさ}は{問題|もんだい}なさそうですか。", "Vất vả rồi. Hệ thống chạy có ổn không?"),
      L("グエン", "はい、ログインと{注文|ちゅうもん}の{流|なが}れは{確認|かくにん}しました。", "Vâng, em đã kiểm tra luồng đăng nhập và đặt hàng."),
      L("グエン", "{今|いま}のところ、エラーログに{異常|いじょう}はありません。", "Hiện tại log lỗi không có gì bất thường."),
      L("吉田", "こちらでも{一時間|いちじかん}ほど{監視|かんし}しておきます。", "Phía tôi cũng sẽ giám sát khoảng một tiếng."),
      L("グエン", "ありがとうございます。{何|なに}か{出|で}たら、すぐにチャットで{知|し}らせてください。", "Cảm ơn anh. Có gì phát sinh anh báo em ngay qua chat nhé."),
      L("吉田", "{了解|りょうかい}です。{明日|あした}の{朝|あさ}も{一度|いちど}{確認|かくにん}しましょう。", "Rõ. Sáng mai mình kiểm tra lại một lần nữa."),
    ],
    vocab_notes: [
      { term: "動作", reading: "どうさ", meaning_vi: "hoạt động (của hệ thống)" },
      { term: "異常", reading: "いじょう", meaning_vi: "bất thường" },
      { term: "監視", reading: "かんし", meaning_vi: "giám sát" },
    ],
    grammar_notes: [
      { pattern: "〜なさそうです", note_vi: "Có vẻ không có (vấn đề gì)." },
      { pattern: "〜たら、すぐに〜", note_vi: "Khi điều kiện xảy ra thì làm ngay." },
    ],
    alternatives: [
      { ja: "{本日|ほんじつ}のリリース{作業|さぎょう}は{予定通|よていどお}り{終了|しゅうりょう}いたしました。", vi: "Công việc release hôm nay đã kết thúc đúng kế hoạch.", nuance_vi: "Trang trọng, dùng cho thông báo gửi cả nhóm hoặc qua email." },
    ],
    other_situations: [
      { situation_vi: "Phát hiện lỗi ngay sau khi deploy", ja: "{一部|いちぶ}の{画面|がめん}でエラーが{出|で}ているので、{切|き}り{戻|もど}しを{検討|けんとう}します。", vi: "Một số màn hình đang báo lỗi nên em đang cân nhắc rollback." },
    ],
    drills: [
      { prompt_vi: "Báo deploy đã xong", model_ja: "{先|さき}ほどデプロイが{完了|かんりょう}しました。", hint_vi: "Dùng 先ほど thay cho さっき." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{動作|どうさ}は{問題|もんだい}なさそうですか。", npc_vi: "Hệ thống chạy có ổn không?",
        options: [
          O("{主|おも}な{機能|きのう}は{確認|かくにん}しました。しばらくログを{見|み}ておきます。", "Em đã kiểm tra các chức năng chính. Em sẽ theo dõi log thêm một lúc.", "best", "Nói rõ phạm vi đã kiểm tra và việc tiếp theo.", null),
          O("デプロイしたので、もう{帰|かえ}ります。", "Deploy xong rồi nên em về đây.", "poor", "Bỏ về mà không kiểm tra hay theo dõi lỗi.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-incident-alert",
    category: "it-dev",
    level_hint: "N2",
    title: "Báo sự cố đang diễn ra cho nhóm",
    context: "Nhiều người dùng không đăng nhập được. Nguyễn báo ngay cho trưởng nhóm Tanaka và Yoshida ở đội vận hành.",
    goal: "Báo sự cố theo thứ tự hiện tượng, thời điểm, phạm vi ảnh hưởng và việc đang làm.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "田中", role: "Trưởng nhóm" },
      { name: "吉田", role: "Đội vận hành" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{緊急|きんきゅう}の{連絡|れんらく}です。{本番|ほんばん}でインシデントが{発生|はっせい}しています。", "Thông báo khẩn. Đang có sự cố trên môi trường thật ạ."),
      L("グエン", "{十四時|じゅうよじ}{頃|ごろ}から、ユーザーがログインできない{状態|じょうたい}です。", "Từ khoảng 14 giờ, người dùng không đăng nhập được."),
      L("田中", "{影響|えいきょう}の{範囲|はんい}は{分|わ}かりますか。", "Có biết phạm vi ảnh hưởng không?"),
      L("グエン", "{全|ぜん}ユーザーかどうかは{調査中|ちょうさちゅう}ですが、{問|と}い{合|あ}わせがすでに{十件|じゅっけん}{以上|いじょう}{来|き}ています。", "Có phải toàn bộ người dùng hay không thì đang điều tra, nhưng đã có hơn 10 yêu cầu hỗ trợ."),
      L("吉田", "サーバーを{確認|かくにん}したところ、データベースの{接続数|せつぞくすう}が{上限|じょうげん}に{達|たっ}しています。", "Kiểm tra máy chủ thì thấy số kết nối cơ sở dữ liệu đã chạm trần."),
      L("田中", "では、{吉田|よしだ}さんは{復旧|ふっきゅう}を{優先|ゆうせん}してください。グエンさんは{直前|ちょくぜん}の{変更|へんこう}を{確認|かくにん}して。", "Vậy anh Yoshida ưu tiên khôi phục. Nguyễn kiểm tra các thay đổi gần nhất."),
      L("グエン", "{承知|しょうち}しました。{三十分|さんじゅっぷん}ごとに{状況|じょうきょう}を{報告|ほうこく}します。", "Em rõ. Cứ 30 phút em sẽ báo tình hình."),
    ],
    vocab_notes: [
      { term: "緊急", reading: "きんきゅう", meaning_vi: "khẩn cấp" },
      { term: "影響範囲", reading: "えいきょうはんい", meaning_vi: "phạm vi ảnh hưởng" },
      { term: "復旧", reading: "ふっきゅう", meaning_vi: "khôi phục" },
      { term: "上限に達する", reading: "じょうげんにたっする", meaning_vi: "chạm mức tối đa" },
    ],
    grammar_notes: [
      { pattern: "〜たところ", note_vi: "Làm xong một việc thì phát hiện ra điều gì." },
      { pattern: "〜かどうかは調査中です", note_vi: "Nói rõ điều chưa xác định và đang kiểm tra." },
    ],
    alternatives: [
      { ja: "{障害|しょうがい}の{第一報|だいいっぽう}です。{詳細|しょうさい}は{確認|かくにん}でき{次第|しだい}お{知|し}らせします。", vi: "Đây là báo cáo đầu tiên về sự cố. Chi tiết sẽ thông báo ngay khi xác nhận được.", nuance_vi: "Văn phong báo cáo sự cố bằng tin nhắn hoặc email." },
    ],
    other_situations: [
      { situation_vi: "Báo sự cố đã được khôi phục", ja: "{十五時|じゅうごじ}に{復旧|ふっきゅう}しました。{原因|げんいん}は{引|ひ}き{続|つづ}き{調査|ちょうさ}します。", vi: "Đã khôi phục lúc 15 giờ. Nguyên nhân chúng tôi tiếp tục điều tra." },
    ],
    drills: [
      { prompt_vi: "Báo từ 14 giờ không đăng nhập được", model_ja: "{十四時|じゅうよじ}{頃|ごろ}からログインできない{状態|じょうたい}です。", hint_vi: "Nêu thời điểm trước, hiện tượng sau." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{今|いま}、どういう{状況|じょうきょう}ですか。", npc_vi: "Tình hình hiện giờ thế nào?",
        options: [
          O("ログインできない{状態|じょうたい}が{続|つづ}いています。{原因|げんいん}は{調査中|ちょうさちゅう}です。", "Tình trạng không đăng nhập được vẫn tiếp diễn. Nguyên nhân đang điều tra.", "best", "Tách rõ sự thật và phần chưa biết.", null),
          O("たぶんすぐ{直|なお}るので、{大丈夫|だいじょうぶ}です。", "Chắc sẽ tự ổn sớm thôi, không sao đâu.", "poor", "Đoán mò và làm giảm mức độ khẩn cấp.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-incident-client",
    category: "it-dev",
    level_hint: "N2",
    title: "Cập nhật tình hình sự cố cho khách hàng",
    context: "Hệ thống của khách hàng Ito đang gặp sự cố. Nguyễn, đại diện ナカシマ, gọi điện cập nhật tình hình.",
    goal: "Xin lỗi, nêu tình hình hiện tại, điều chưa rõ và thời điểm báo cáo tiếp theo bằng kính ngữ.",
    characters: [
      { name: "グエン", role: "Phụ trách hệ thống của ナカシマ" },
      { name: "伊藤", role: "Khách hàng" },
    ],
    politeness: "keigo",
    lines: [
      L("グエン", "{伊藤|いとう}{様|さま}、この{度|たび}はご{迷惑|めいわく}をおかけして、{大変|たいへん}{申|もう}し{訳|わけ}ございません。", "Thưa anh Ito, chúng tôi vô cùng xin lỗi vì đã gây phiền phức lần này."),
      L("伊藤", "{状況|じょうきょう}はどうなっていますか。こちらも{業務|ぎょうむ}が{止|と}まっていて{困|こま}っています。", "Tình hình thế nào rồi? Công việc bên tôi cũng đang đình trệ, khổ lắm."),
      L("グエン", "{現在|げんざい}、{注文|ちゅうもん}の{登録|とうろく}ができない{状態|じょうたい}を{確認|かくにん}しており、{復旧|ふっきゅう}{作業|さぎょう}を{進|すす}めております。", "Hiện chúng tôi đã xác nhận tình trạng không đăng ký được đơn hàng và đang tiến hành khôi phục."),
      L("伊藤", "いつ{頃|ごろ}{直|なお}りそうですか。", "Khoảng khi nào thì sửa xong?"),
      L("グエン", "{申|もう}し{訳|わけ}ございません。{確|たし}かな{時間|じかん}はまだ{申|もう}し{上|あ}げられない{状況|じょうきょう}です。", "Chúng tôi xin lỗi. Hiện chưa thể nói chắc thời gian ạ."),
      L("グエン", "{十六時|じゅうろくじ}に、{改|あらた}めて{状況|じょうきょう}をご{報告|ほうこく}いたします。", "16 giờ chúng tôi sẽ báo cáo lại tình hình."),
      L("伊藤", "{分|わ}かりました。{必|かなら}ず{連絡|れんらく}してください。", "Được rồi. Nhất định phải liên lạc nhé."),
      L("グエン", "はい、{必|かなら}ずご{連絡|れんらく}いたします。{失礼|しつれい}いたします。", "Vâng, chắc chắn chúng tôi sẽ liên lạc. Xin phép anh."),
    ],
    vocab_notes: [
      { term: "ご迷惑をおかけする", reading: "ごめいわくをおかけする", meaning_vi: "gây phiền phức (cách nói khiêm nhường)" },
      { term: "業務", reading: "ぎょうむ", meaning_vi: "nghiệp vụ, công việc" },
      { term: "改めて", reading: "あらためて", meaning_vi: "một lần nữa, vào dịp khác" },
      { term: "復旧作業", reading: "ふっきゅうさぎょう", meaning_vi: "công việc khôi phục" },
    ],
    grammar_notes: [
      { pattern: "〜ております", note_vi: "Khiêm nhường ngữ của 〜ています khi nói với khách." },
      { pattern: "ご〜いたします", note_vi: "Khiêm nhường ngữ cho hành động của mình hướng tới đối phương." },
    ],
    alternatives: [
      { ja: "{原因|げんいん}と{再発|さいはつ}{防止策|ぼうしさく}につきましては、{後日|ごじつ}{書面|しょめん}にてご{説明|せつめい}いたします。", vi: "Về nguyên nhân và biện pháp ngăn tái diễn, chúng tôi sẽ giải thích bằng văn bản sau.", nuance_vi: "Dùng khi sự cố đã tạm ổn, hứa báo cáo chính thức." },
    ],
    other_situations: [
      { situation_vi: "Báo cho khách đã khôi phục", ja: "お{待|ま}たせいたしました。システムは{復旧|ふっきゅう}いたしましたので、ご{確認|かくにん}をお{願|ねが}いいたします。", vi: "Xin lỗi đã để anh chờ. Hệ thống đã khôi phục, mong anh kiểm tra giúp." },
    ],
    drills: [
      { prompt_vi: "Hẹn báo cáo lại lúc 16 giờ", model_ja: "{十六時|じゅうろくじ}に{改|あらた}めてご{報告|ほうこく}いたします。", hint_vi: "Dùng ご報告いたします." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "いつ{直|なお}るんですか。", npc_vi: "Bao giờ mới sửa xong?",
        options: [
          O("{確|たし}かな{時間|じかん}は{調査中|ちょうさちゅう}です。{十六時|じゅうろくじ}に{改|あらた}めてご{連絡|れんらく}いたします。", "Thời gian chính xác chúng tôi đang xác minh. 16 giờ chúng tôi sẽ liên lạc lại.", "best", "Không hứa bừa và đưa mốc cập nhật cụ thể.", null),
          O("{私|わたし}にも{分|わ}かりません。", "Tôi cũng chẳng biết.", "poor", "Thiếu trách nhiệm, khách không biết bao giờ có thông tin.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-spec-clarify",
    category: "it-dev",
    level_hint: "N3",
    title: "Hỏi lại yêu cầu chưa rõ với PM",
    context: "PM Kato yêu cầu làm cho danh sách khách hàng 'dễ xem hơn' nhưng chưa nói cụ thể.",
    goal: "Hỏi cụ thể điều PM muốn và tóm tắt lại để thống nhất cách hiểu.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "加藤", role: "PM" },
    ],
    politeness: "polite",
    lines: [
      L("グエン", "{加藤|かとう}さん、{顧客|こきゃく}{一覧|いちらん}の{件|けん}で{確認|かくにん}してもいいですか。", "Chị Kato, em xác nhận về danh sách khách hàng được không ạ?"),
      L("グエン", "「{見|み}やすくする」というのは、{具体的|ぐたいてき}にはどういうことでしょうか。", "'Làm cho dễ xem' cụ thể là thế nào ạ?"),
      L("加藤", "{今|いま}は{項目|こうもく}が{多|おお}すぎて、{探|さが}しにくいと{言|い}われているんです。", "Hiện giờ người ta phàn nàn là quá nhiều mục, khó tìm."),
      L("グエン", "では、{表示|ひょうじ}する{項目|こうもく}を{減|へ}らす、という{理解|りかい}でよろしいですか。", "Vậy em hiểu là giảm bớt số mục hiển thị, đúng không ạ?"),
      L("加藤", "それもありますが、{会社名|かいしゃめい}で{並|なら}べ{替|か}えもできるようにしてほしいです。", "Cả cái đó nữa, nhưng chị còn muốn sắp xếp được theo tên công ty."),
      L("グエン", "わかりました。{項目|こうもく}の{削減|さくげん}と{並|なら}べ{替|か}えの{二点|にてん}ですね。", "Em hiểu rồi. Gồm hai điểm: giảm mục và thêm sắp xếp."),
      L("グエン", "{簡単|かんたん}な{画面|がめん}{案|あん}を{作|つく}りますので、{一度|いちど}{見|み}ていただけますか。", "Em sẽ làm bản phác màn hình đơn giản, chị xem qua giúp em nhé?"),
      L("加藤", "はい、お{願|ねが}いします。", "Ừ, nhờ em."),
    ],
    vocab_notes: [
      { term: "顧客一覧", reading: "こきゃくいちらん", meaning_vi: "danh sách khách hàng" },
      { term: "項目", reading: "こうもく", meaning_vi: "mục, trường dữ liệu" },
      { term: "並べ替え", reading: "ならべかえ", meaning_vi: "sắp xếp lại" },
      { term: "理解", reading: "りかい", meaning_vi: "cách hiểu, sự hiểu" },
    ],
    grammar_notes: [
      { pattern: "〜というのは、どういうことでしょうか", note_vi: "Hỏi rõ ý nghĩa của một cách diễn đạt mơ hồ." },
      { pattern: "〜という理解でよろしいですか", note_vi: "Tóm tắt lại để xác nhận mình hiểu đúng." },
    ],
    alternatives: [
      { ja: "{認識|にんしき}のずれがないように、{要件|ようけん}を{整理|せいり}させていただけますか。", vi: "Để tránh hiểu lệch, cho em tổng hợp lại yêu cầu được không ạ?", nuance_vi: "Trang trọng, dùng được với khách hàng." },
    ],
    other_situations: [
      { situation_vi: "Hỏi độ ưu tiên", ja: "この{二|ふた}つのうち、どちらを{優先|ゆうせん}すればよろしいですか。", vi: "Trong hai việc này, em nên ưu tiên việc nào ạ?" },
    ],
    drills: [
      { prompt_vi: "Xác nhận cách hiểu là giảm số mục", model_ja: "{項目|こうもく}を{減|へ}らすという{理解|りかい}でよろしいですか。", hint_vi: "Nội dung + という理解でよろしいですか." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "この{画面|がめん}、もっと{見|み}やすくしてください。", npc_vi: "Làm màn hình này dễ xem hơn nhé.",
        options: [
          O("{承知|しょうち}しました。{特|とく}に{見|み}にくいのはどの{部分|ぶぶん}でしょうか。", "Em rõ ạ. Phần nào đang khó xem nhất ạ?", "best", "Nhận việc và hỏi ngay vào điểm cụ thể.", null),
          O("はい、{適当|てきとう}に{直|なお}しておきます。", "Vâng, em sửa đại đi là được.", "poor", "Không làm rõ yêu cầu, dễ phải làm lại.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
  {
    key: "it-spec-email",
    category: "it-dev",
    level_hint: "N2",
    title: "Xác nhận thay đổi đặc tả bằng email",
    context: "Sau cuộc họp, khách hàng Watanabe đổi định dạng file xuất. Nguyễn soạn email xác nhận và nhờ trưởng nhóm Suzuki xem.",
    goal: "Soạn email ghi rõ nội dung thay đổi, ảnh hưởng tới lịch và xin khách xác nhận trước hạn.",
    characters: [
      { name: "グエン", role: "Lập trình viên" },
      { name: "鈴木", role: "Trưởng nhóm" },
    ],
    politeness: "mixed",
    lines: [
      L("グエン", "{鈴木|すずき}さん、{仕様|しよう}{変更|へんこう}の{確認|かくにん}メールを{書|か}いたので、{見|み}ていただけますか。", "Anh Suzuki, em viết email xác nhận thay đổi đặc tả rồi, anh xem giúp em được không ạ?"),
      L("鈴木", "どれどれ。「{本日|ほんじつ}のお{打|う}ち{合|あ}わせで{伺|うかが}った{変更点|へんこうてん}を、{下記|かき}の{通|とお}りご{確認|かくにん}いたします」。", "Xem nào. 'Chúng tôi xin xác nhận các điểm thay đổi đã nghe trong buổi họp hôm nay như dưới đây'."),
      L("鈴木", "{出力|しゅつりょく}{形式|けいしき}がExcelからCSVに{変|か}わる{点|てん}は{書|か}いてあるね。", "Điểm đổi định dạng xuất từ Excel sang CSV thì có ghi rồi."),
      L("鈴木", "ただ、{納期|のうき}への{影響|えいきょう}も{書|か}いたほうがいいよ。", "Nhưng nên ghi thêm ảnh hưởng tới hạn giao."),
      L("グエン", "はい。「この{変更|へんこう}に{伴|ともな}い、{納品|のうひん}が{三日|みっか}ほど{後|うし}ろ{倒|だお}しになる{見込|みこ}みです」でいかがでしょうか。", "Vâng. 'Do thay đổi này, dự kiến việc bàn giao lùi khoảng 3 ngày', anh thấy được không ạ?"),
      L("鈴木", "いいね。{最後|さいご}に{返事|へんじ}の{期限|きげん}も{入|い}れておいて。", "Ổn đấy. Cuối thư ghi thêm hạn trả lời nhé."),
      L("グエン", "「{水曜日|すいようび}までにご{返信|へんしん}いただけますと{幸|さいわ}いです」と{追記|ついき}します。", "Em sẽ thêm câu 'Rất mong nhận được phản hồi trước thứ Tư'."),
    ],
    vocab_notes: [
      { term: "仕様変更", reading: "しようへんこう", meaning_vi: "thay đổi đặc tả" },
      { term: "納期", reading: "のうき", meaning_vi: "hạn giao hàng" },
      { term: "後ろ倒し", reading: "うしろだおし", meaning_vi: "lùi lịch về sau" },
      { term: "追記", reading: "ついき", meaning_vi: "viết bổ sung" },
    ],
    grammar_notes: [
      { pattern: "〜に伴い", note_vi: "Kéo theo, cùng với sự thay đổi nào đó; dùng trong văn viết công việc." },
      { pattern: "〜いただけますと幸いです", note_vi: "Cách nhờ rất lịch sự trong email." },
    ],
    alternatives: [
      { ja: "{認識|にんしき}に{相違|そうい}がございましたら、ご{指摘|してき}くださいますようお{願|ねが}いいたします。", vi: "Nếu cách hiểu có điểm khác biệt, mong anh/chị chỉ ra giúp.", nuance_vi: "Câu kết email xác nhận rất phổ biến trong công việc." },
    ],
    other_situations: [
      { situation_vi: "Nhắc khách chưa trả lời", ja: "{先日|せんじつ}お{送|おく}りした{仕様|しよう}の{件|けん}、ご{確認|かくにん}の{状況|じょうきょう}はいかがでしょうか。", vi: "Về đặc tả gửi hôm trước, anh/chị đã xem tới đâu rồi ạ?" },
    ],
    drills: [
      { prompt_vi: "Viết câu xin phản hồi trước thứ Tư", model_ja: "{水曜日|すいようび}までにご{返信|へんしん}いただけますと{幸|さいわ}いです。", hint_vi: "Kết bằng いただけますと幸いです." },
    ],
    roleplay: [
      {
        id: "t1", npc_ja: "{納期|のうき}への{影響|えいきょう}はどう{書|か}く？", npc_vi: "Ảnh hưởng tới hạn giao em viết thế nào?",
        options: [
          O("「{変更|へんこう}に{伴|ともな}い、{納品|のうひん}が{三日|みっか}ほど{遅|おく}れる{見込|みこ}みです」と{書|か}きます。", "Em sẽ viết 'Do thay đổi, dự kiến bàn giao chậm khoảng 3 ngày'.", "best", "Nêu rõ nguyên nhân và mức ảnh hưởng.", null),
          O("お{客|きゃく}{様|さま}が{気|き}にするので、{書|か}かないでおきます。", "Khách sẽ để ý nên em không ghi ạ.", "poor", "Giấu ảnh hưởng tới lịch sẽ gây tranh chấp về sau.", null),
        ],
      },
    ],
    references: [],
    tags: [],
  },
];
