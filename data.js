/* ==========================================================================
   台湾語・台湾文化アトラス (Tâi-gí & Taiwan Atlas)
   Comprehensive Structured Data:
   Curriculum (8 Chapters), 7 Tones & Tone Sandhi, Taigi vs Mandarin,
   Practical Phrases (42), Culture Pillars (6), Drink Customizer,
   Major Cities (9), Quiz (20), Glossary (60)
   ========================================================================== */

window.TW_DATA = (function () {
  "use strict";

  const STAGES = [
    { id: "all", label: "すべて", range: "全8章" },
    { id: "basics", label: "基礎・文字", range: "第1–2章" },
    { id: "phonetics", label: "発音・声調", range: "第3–4章" },
    { id: "grammar", label: "文法・数字", range: "第5–6章" },
    { id: "practice", label: "由来語・実践", range: "第7–8章" }
  ];

  const CHAPTERS = [
    {
      id: "ch1",
      num: "01",
      stage: "basics",
      stageLabel: "Stage I · 基礎・文字",
      title: "台湾語（台語）とは？— 台湾華語との違い",
      subtitle: "台湾語（Tâi-gí）と台湾華語（国語）の関係を整理し、日本人が学ぶ魅力を知る",
      summary:
        "日本で「台湾の言葉」というと、公用語として全国で通じる**台湾華語（國語・北京語ベース）**と、古くから日常で話されてきた**台湾語（臺語 / Tâi-gí・閩南語系）**が混同されがち。このサイトは後者の**台湾語（Tâi-gí）**を中心に学び、旅行で役立つ台湾華語との違いも比較する。",
      points: [
        "**台湾語（Tâi-gí / 台語）**は福建南部（閩南）にルーツを持ち、台湾の市場・夜市・家庭・中南部（台中・台南・高雄など）で今も話される",
        "**台湾華語（國語）**は学校教育・ニュース・公的機関で使われる共通語で、声調は4つ。台湾語には**実質7つの声調**と独特の**変調（声調シフト）**がある",
        "台湾には**客家語（Hak-kâ-fa）**や**16の原住民族語**もあり、国家言語発展法ですべての母語が継承されている",
        "旅行先で「多謝（To-siā）」「好食（Hó-tsia̍h）」など**台湾語を一言添えるだけで、現地の人との距離が縮まる**"
      ],
      tableHeaders: ["日本語", "台湾語（臺語・Tâi-gí）", "台湾華語（國語）", "使い分けのポイント"],
      tableRows: [
        ["ありがとう", "多謝 (To-siā) / 感謝 (Kám-siā)", "謝謝 (Xièxie)", "屋台や市場で「トーシャー」と言うと喜ばれる"],
        ["おいしい！", "好食 (Hó-tsia̍h)", "好吃 (Hǎochī)", "台南・高雄の食堂では「チン ホージアッ」が定番"],
        ["すみません", "歹勢 (Pháinn-sè)", "不好意思 (Bù hǎoyìsi)", "台湾全土で若者も華語会話に混ぜて使う超頻出語"],
        ["こんにちは・元気？", "食飽未？(Tsia̍h-pá--bē?)", "你好 (Nǐ hǎo)", "直訳は「ごはん食べた？」。台湾流の温かい挨拶"],
        ["いくらですか？", "外濟錢？(Guā-tsē tsînn?)", "多少錢？(Duōshǎo qián?)", "伝統市場・朝市では台湾語で値段を聞く場面が多い"]
      ],
      tip:
        "台湾の若者同士の会話でも「歹勢（Pháinn-sè）」「讚（Tsàn）」「古錐（Kóo-tsui）」などの台湾語単語は台湾華語に混ぜて使われる。台湾語を知ると台湾の空気感がわかる。",
      check: {
        question: "台湾の日常会話で「ごはん食べた？」がそのまま「こんにちは・元気？」の挨拶になる台湾語表現はどれ？",
        options: [
          "多謝 (To-siā)",
          "食飽未？ (Tsia̍h-pá--bē?)",
          "無要緊 (Bô-iàu-kín)",
          "歹勢 (Pháinn-sè)"
        ],
        answerIndex: 1,
        explanation: "「食飽未？（Tsia̍h-pá--bē? / ジアッパーベー？）」は直訳で「お腹いっぱい食べた？」。相手を気遣う、台湾で最も温かい日常の挨拶"
      }
    },
    {
      id: "ch2",
      num: "02",
      stage: "basics",
      stageLabel: "Stage I · 基礎・文字",
      title: "台湾語の文字と表記 — 漢字と臺羅（Tâi-lô）",
      subtitle: "台湾教育部が定めた「臺羅（ローマ字表記）」「推薦漢字」と、伝統的な「白話字（POJ）」の見方",
      summary:
        "台湾語は長く話し言葉が中心で、同じ言葉に複数の漢字が当てられてきた。現在は台湾教育部が定めた**推薦漢字**と**臺灣閩南語羅馬字拼音方案（通称：臺羅 / Tâi-lô）**が標準で、教科書・辞書・駅名アナウンスの表記に広く使われる。",
      points: [
        "**臺羅（Tâi-lô）**はローマ字＋声調記号で台湾語の音を正確に表す。本サイトも臺羅表記を採用",
        "**oo（開いたオ）**と**o（やや狭いオ）**の区別：`hó`（好）と `kóo`（古）は母音の開きが違う。**白話字（POJ）**では `oo` を `o͘`、`ts/tsh` を `ch/chh` と書く",
        "**-nn は鼻母音**：語尾の `nn` は鼻に抜ける母音（例：`sann` 三、`tsînn` 錢、`pháinn` 歹）。「ン」と舌を付けず、母音全体を鼻に響かせる",
        "**ハイフン（-）とダブルハイフン（--）**：`-` は語の結びつき（前の音節が変調する合図）、`--` は後続が**軽声（低く弱く発音し、前の音節は変調しない）**になる目印"
      ],
      tableHeaders: ["表記記号", "臺羅の例", "白話字（POJ）", "読み方・意味のポイント"],
      tableRows: [
        ["ts / tsh", "tsia̍h（食） / tshài（菜）", "chia̍h / chhài", "「ツ／チ」系。h が付くと息を強く出す有気音"],
        ["oo / o", "kóo-tsui（古錐）", "kó͘-chui", "oo は口を丸く開く「オー」、o は日本語の「オ」に近い"],
        ["-nn（鼻母音）", "tsînn（錢） / sann（三）", "chîⁿ / saⁿ", "母音を鼻に抜く音。「チィー」「サァー」のように響かせる"],
        ["--（軽声）", "tsia̍h-pá--bē（食飽未）", "chia̍h-pá--bē", "ダブルハイフンの後は軽く低く読み、直前の音節は本調のまま"],
        ["m / ng（音節主音）", "m̄（毋） / pn̄g（飯）", "m̄ / pn̄g", "子音だけで1音節になる。pn̄g は「プン（鼻音）」と発音"]
      ],
      tip:
        "街の看板には当て字（例：「好呷」＝好食、「拍謝」＝歹勢）も多い。当て字と教育部推薦漢字の両方を知ると、夜市やSNSの看板が読める",
      check: {
        question: "臺羅表記で「tsînn（錢＝お金）」のように語末に付く「-nn」は何を表している？",
        options: [
          "音を2倍の長さで伸ばす記号",
          "鼻に抜ける母音（鼻母音）",
          "直前の音を低く弱くする軽声",
          "日本語の「っ（促音）」"
        ],
        answerIndex: 1,
        explanation: "「-nn」は鼻母音（nasalization）を示す。フランス語の鼻母音のように口と鼻の両方に響かせる"
      }
    },
    {
      id: "ch3",
      num: "03",
      stage: "phonetics",
      stageLabel: "Stage II · 発音・声調",
      title: "子音と母音のコツ — 日本人がつまずきやすい音",
      subtitle: "無気音・有気音・濁音の3項対立と、日本語の「っ」に似て非なる入声語尾（-p, -t, -k, -h）",
      summary:
        "台湾語には日本語の濁音（バ行・ガ行・ザ行）に似た**有声子音（b, l, g, j）**があり、北京語より日本人に親しみやすい面がある。要点は**「無気音 vs 有気音 vs 濁音」の3区別**と**「詰まる語尾（-p, -t, -k, -h）」**の2点。",
      points: [
        "**3つの破裂音グループ**：無気音（`p, t, k, ts`：息を出さず張りのある音）、有気音（`ph, th, kh, tsh`：ティッシュが揺れるほど強く息を吐く）、有声子音（`b, l, g, j`：喉を震わせる濁音）",
        "**台湾語の b / g は少し鼻がかる**：`bah`（肉）の `b` は日本語の「バ」より「ンバ」寄り、`guá`（我）の `g` は鼻濁音に近い柔らかな「グア」",
        "**-m / -n / -ng の3つの「ン」**：`-m` は唇を閉じる（`kám-siā` 感謝）、`-n` は舌先を歯茎につける（`Tâi-uân` 台灣）、`-ng` は喉の奥を閉じる（`thng` 湯）",
        "**入声語尾（-p, -t, -k, -h）**：音節末で息をピタッと止める音。`-p` は唇、`-t` は舌先、`-k` は喉奥で止め、`-h` は声門で急に切る（日本語の「あっ！」の感覚）。"
      ],
      tableHeaders: ["分類", "文字", "代表例（臺羅・漢字）", "発音のコツ"],
      tableRows: [
        ["無気音", "p / t / k / ts", "pak（北）/ tê（茶）/ ke（雞）", "日本語の「パ・タ・カ」より息を抑え、芯のある音で"],
        ["有気音", "ph / th / kh / tsh", "pháng（パン）/ thng（湯）/ khì（去）", "口の前に手のひらを当て、強い風を感じるほど息を出す"],
        ["濁音系", "b / l / g / j", "bô（無）/ lí（你）/ gû（牛）/ ji̍t（日）", "日本語のバ・ラ・ガ・ジに近い有声音（台湾語の大きな特徴）"],
        ["鼻音語尾", "-m / -n / -ng", "lâm（南）/ lâng（人）/ tsîn（真）", "-m は口を閉じ、-n は舌先を上げ、-ng は口を開けたまま奥で響かす"],
        ["入声語尾", "-p / -t / -k / -h", "tsa̍p（十）/ it（一）/ la̍k（六）/ tsia̍h（食）", "母音を短く切り、破裂させずに口の形だけ作って息を止める"]
      ],
      tip:
        "「十（tsa̍p）」は「ツァップ」と「プ」を吹き出さず、「ツァッ」と言いながら唇を閉じたまま止めるのが現地流",
      check: {
        question: "台湾語の「pháng（パン）」の頭子音「ph」の正しい発音方法はどれ？",
        options: [
          "英語の photo のように「フ」と発音する",
          "息を強く吐き出す「p（有気音）」で発音する",
          "息を全く出さない「p（無気音）」で発音する",
          "日本語の「バ」のように濁音で発音する"
        ],
        answerIndex: 1,
        explanation: "臺羅の「ph」は英語の f ではなく、強い息を伴う有気音「pʰ」。th, kh, tsh も同様に強い有気音"
      }
    },
    {
      id: "ch4",
      num: "04",
      stage: "phonetics",
      stageLabel: "Stage II · 発音・声調",
      title: "7つの声調と変調（Piàn-tiāu）の仕組み",
      subtitle: "台湾語最大の特徴「7声調」と、語末以外の音節の音程が変わる「変調サイクル」を直感で理解",
      summary:
        "伝統的には「8声」だが、現代の主流の台湾語では第6声が第2声と合流し、**実際に使い分けるのは7つの声調（第1・2・3・4・5・7・8声）**。2音節以上の語では**最後の音節だけが元の声調（本調）を保ち、前の音節は規則通りに音程が変わる（変調）**。",
      points: [
        "**舒声（長く伸びる5つの声調）**：第1声（高平 44）、第2声（高降 51）、第3声（低降 21）、第5声（上昇 24）、第7声（中平 33）。",
        "**入声（-p/-t/-k/-h で短く止まる2つの声調）**：第4声（低短 32ʔ）、第8声（高短 4ʔ）。",
        "**変調の基本ルール（舒声サイクル）**：`5 → 7 → 3 → 2 → 1 → 7`（主流の通行腔・中南部型）。第1声は7に、7は3に、3は2に、2は1に、5は7（北部の一部では3）に変わる。",
        "**入声の変調**：`-p/-t/-k` 終わりは `4 ↔ 8` で高低が入れ替わる。`-h` 終わりは `-h` が脱落して伸び、**第4声(-h) → 第2声**、**第8声(-h) → 第3声**になる（例：`tsia̍h-pn̄g` 食飯 → 実際は `tsià-pn̄g`）。"
      ],
      tableHeaders: ["声調番号", "名称・記号", "音高イメージ", "例（臺羅・漢字）", "変調すると…"],
      tableRows: [
        ["第1声", "陰平（無印）", "高く平ら (44)", "tang（東） / to（多）", "→ 第7声（中平）"],
        ["第2声", "陰上（á）", "高くから急降 (51)", "tóng（黨） / hó（好）", "→ 第1声（高平）"],
        ["第3声", "陰去（à）", "低く下がる (21)", "tòng（棟） / sè（勢）", "→ 第2声（高降）"],
        ["第4声", "陰入（無印+p/t/k/h）", "低く短い (32ʔ)", "pak（北） / pah（百）", "p/t/k → 第8声 / -h → 第2声"],
        ["第5声", "陽平（â）", "低から上昇 (24)", "tâng（銅） / Tâi（臺）", "→ 第7声（通行腔）/ 第3声（泉州系）"],
        ["第7声", "陽去（ā）", "中ほどで平ら (33)", "tōng（洞） / siā（謝）", "→ 第3声（低降）"],
        ["第8声", "陽入（a̍+p/t/k/h）", "高く短い (4ʔ)", "to̍k（毒） / tsia̍h（食）", "p/t/k → 第4声 / -h → 第3声"]
      ],
      tip:
        "全ルールの暗記は不要。下の「インタラクティブ声調＆変調ラボ」で音程カーブを聴き、「台灣 Tâi-uân」「好食 hó-tsia̍h」「多謝 to-siā」のように**単語のかたまりのメロディごと**覚えるのが近道",
      check: {
        question: "2音節語「好食（hó-tsia̍h＝おいしい）」を実際に発音するとき、第2声の「hó」はどう変調する？",
        options: [
          "変調せず第2声のまま読む",
          "第1声（高く平ら：ho）に変調する",
          "第3声（低く下がる：hò）に変調する",
          "第5声（上昇：hô）に変調する"
        ],
        answerIndex: 1,
        explanation: "変調サイクル「2 → 1」で、語末でない第2声「hó」は高く平らな第1声「ho」に変わり、「ho-tsia̍h（ホー・ジアッ）」と発音される"
      }
    },
    {
      id: "ch5",
      num: "05",
      stage: "grammar",
      stageLabel: "Stage III · 文法・数字",
      title: "基本文法と語順 — 「有／無」「〜無？」の魔法",
      subtitle: "基本語順は「主語＋動詞＋目的語（SVO）」。否定3兄弟と疑問文で会話の幅が広がる",
      summary:
        "台湾語の語順は英語や台湾華語と同じ**SVO（主語＋動詞＋目的語）**。日本語と違い動詞が目的語の前に来るが、時制による動詞の活用はない。**「有（ū）／無（bô）」**と**文末の「〜無（--bô）？」**を覚えると自然な会話ができる。",
      points: [
        "**A は B です（sī 是）**：`Guá sī Ji̍t-pún-lâng.`（我是日本人＝私は日本人です）。否定は `m̄-sī`（毋是＝〜ではない）",
        "**否定の3兄弟**：`bô`（無＝ない・〜しなかった）、`m̄`（毋＝意志の否定・〜しない）、`bē`（袂＝できない・〜しないだろう）",
        "**万能疑問文「〜無（--bô）？」**：平叙文の最後に `--bô` を付けると「〜ですか？／〜しましたか？」になる（例：`Lí ū tsînn--bô?` お金ある？、`Hó-tsia̍h--bô?` おいしい？）",
        "**強調の「有（ū）」と「真（tsin）」**：動詞の前に `ū`（有）を置いて「ちゃんと〜した／本当に〜だ」と強調する（台湾華語の「我有吃」にも影響している）"
      ],
      tableHeaders: ["文法パターン", "台湾語（漢字＋臺羅）", "カタカナ目安", "日本語訳"],
      tableRows: [
        ["肯定（AはB）", "我是日本人 (Guá sī Ji̍t-pún-lâng)", "グア シー ジップンラン", "私は日本人です"],
        ["否定（〜ではない）", "我毋是台灣人 (Guá m̄-sī Tâi-uân-lâng)", "グア ムシー タイワンラン", "私は台湾人ではありません"],
        ["欲求（〜したい）", "我欲買這个 (Guá beh bé tsit ê)", "グア ベッ ベー ツィッエー", "私はこれを買いたいです"],
        ["疑問（〜ですか？）", "好食無？ (Hó-tsia̍h--bô?)", "ホージアッボー？", "おいしいですか？"],
        ["完了疑問（もう〜？）", "食飽未？ (Tsia̍h-pá--bē?)", "ジアッパーベー？", "もうごはん食べた？"],
        ["可能・許可", "會使無？ (Ē-sái--bô?)", "エーサイボー？", "いいですか？／大丈夫ですか？"]
      ],
      tip:
        "台湾人が華語で「你有去過日本嗎？（日本行ったことある？）」と動詞の前に「有」を置くのは、台湾語の文法（`Lí ū khì kuè Ji̍t-pún--bô?`）が華語に映り込んだ現象（台湾国語の特徴）",
      check: {
        question: "台湾語で「おいしいですか？」と相手に尋ねるとき、最も自然な表現はどれ？",
        options: [
          "好食毋？ (Hó-tsia̍h m̄?)",
          "好食無？ (Hó-tsia̍h--bô?)",
          "毋好食？ (M̄ hó-tsia̍h?)",
          "是好食？ (Sī hó-tsia̍h?)"
        ],
        answerIndex: 1,
        explanation: "文末に軽声の「無（--bô）」を添えるのが最も自然な疑問文。「好食無？（Hó-tsia̍h--bô?）」で「おいしい？」"
      }
    },
    {
      id: "ch6",
      num: "06",
      stage: "grammar",
      stageLabel: "Stage III · 文法・数字",
      title: "数字・時間・お金 — 市場や夜市で値段を聞き取る",
      subtitle: "台湾語の数字には「個数を数える読み（白読）」と「番号・年号の読み（文読）」の2系統がある",
      summary:
        "台湾語には**文白異読（書き言葉読みと話し言葉読み）**がある。数字の「1・2」は使い分けがはっきりしており、物を数えるときは `tsi̍t`（一）・`nn̄g`（兩）、電話番号や順番では `it`（一）・`jī`（二）を使う。通貨の単位（元）は口語で**「箍（khoo）」**。",
      points: [
        "**1〜10（数を数える白読）**：`tsi̍t` (1), `nn̄g` (2), `sann` (3), `sì` (4), `gōo` (5), `la̍k` (6), `tshit` (7), `pueh/peh` (8), `káu` (9), `tsa̍p` (10)。",
        "**お金の単位は「箍（khoo）」**：50元は `gōo-tsa̍p khoo`（五十箍）、100元は `tsi̍t-pah khoo`（一百箍）",
        "**「20」は縮まって `jī-tsa̍p` または `lia̍p`**：25元は `jī-tsa̍p-gōo khoo`（二十五箍）。150元のような端数は「百五」と `pah-gōo` に略すことも多い",
        "**「1つ・2つ」の数え方**：`tsi̍t ê`（一个＝1つ）、`nn̄g ê`（兩個＝2つ）、`sann ê`（三个＝3つ）。夜市では指差しで個数を伝えれば通じる"
      ],
      tableHeaders: ["数字", "白読（個数・値段）", "文読（番号・年号）", "夜市での値段例"],
      tableRows: [
        ["1", "tsi̍t（一） ツィッ", "it（一） イッ", "tsi̍t-pah khoo（100元）"],
        ["2", "nn̄g（兩） ヌン", "jī（二） ジー", "nn̄g-pah khoo（200元）"],
        ["3 / 4", "sann（三） / sì（四）", "sam / sù", "sann-tsa̍p khoo（30元）"],
        ["5 / 6", "gōo（五） / la̍k（六）", "ngóo / lio̍k", "gōo-tsa̍p khoo（50元）"],
        ["7 / 8", "tshit（七） / pueh（八）", "tshit / pat", "pueh-tsa̍p khoo（80元）"],
        ["9 / 10", "káu（九） / tsa̍p（十）", "kiú / si̍p", "tsi̍t-tshing khoo（1,000元）"]
      ],
      tip:
        "市場で「一百五（tsi̍t-pah-gōo）」と言われたら105元ではなく**150元**。「百＋一桁」は十の位を省略する習慣（日本語で「ひゃくごじゅう」を「ひゃくご」と縮めるイメージ）",
      check: {
        question: "夜市の屋台で「gōo-tsa̍p khoo（五十箍）」と言われました。いくら払えばよい？",
        options: ["5元", "15元", "50元", "500元"],
        answerIndex: 2,
        explanation: "「gōo（5）＋tsa̍p（10）＋khoo（元）」で50元。屋台の魯肉飯やドリンクでよく聞く金額"
      }
    },
    {
      id: "ch7",
      num: "07",
      stage: "practice",
      stageLabel: "Stage IV · 由来語・実践",
      title: "台湾語の中の日本語由来語 — 驚きの親近感",
      subtitle: "歴史的な交流を経て台湾語に定着した数十の日本語由来語。今も夜市や日常会話で使われる",
      summary:
        "1895年〜1945年の歴史と戦後の文化交流により、台湾語には**日本語から取り入れられて定着した外来語（日語借詞）**が多い。台湾語の音韻と声調になじみ、今も暮らしの中で使われている。",
      points: [
        "**食の言葉**：`pháng`（パン）、`piān-tong`（弁当）、`oo-lián`（おでん／黒輪）、`sa-sí-mih`（刺身）、`su-sih`（寿司）、`mí-sooh`（味噌）、`ua-sá-bih`（わさび）、`bì-luh`（ビール）。",
        "**乗り物・道具**：`oo-tóo-bái`（オートバイ）、`thoo-lá-khuh`（トラック）、`lôo-lái-bà`（ドライバー）、`la-jí-ooh`（ラジオ）、`kháng-páng`（看板）。",
        "**気持ち・人柄**：`khi-móo-tsih`（気持ち／気分）、`a-sá-lih`（あっさり＝気前がいい・さっぱりした性格）、`ùn-tsiàng`（運ちゃん＝タクシーやバスの運転手への親しみある呼びかけ）",
        "**意味の変化**：日本語の「あっさり」は味に使うことが多いが、台湾語の `a-sá-lih` は主に「**気前がいい・竹を割ったように潔い**」という褒め言葉"
      ],
      tableHeaders: ["台湾語（臺羅）", "カタカナ目安", "元の日本語", "台湾でのニュアンス・使い方"],
      tableRows: [
        ["pháng", "パン", "パン", "台湾華語の「麵包」と並び、ベーカリーや日常で定番"],
        ["oo-tóo-bái", "オートーバイ", "オートバイ", "バイク天国・台湾で最もよく聞く言葉のひとつ"],
        ["oo-lián（黒輪）", "オーリェン", "おでん", "コンビニや屋台の練り物おでん（さつま揚げ風も指す）"],
        ["khi-móo-tsih", "キモーチッ", "気持ち", "「khi-móo-tsih bē-bái（気分悪くないね）」のように使う"],
        ["a-sá-lih", "アッサリッ", "あっさり", "「気前がいい・男前・潔い」という人間性への褒め言葉"],
        ["ùn-tsiàng", "ウンチャン", "運ちゃん", "タクシー運転手さんへの愛称（丁寧に呼ぶ響き）"]
      ],
      tip:
        "台湾語に入った日本語は、台湾語特有の声調や入声（語尾の `-h`）に変化している。日本語そのままの平坦なイントネーションより少し抑揚をつけると通じやすい",
      check: {
        question: "台湾語で使われる日本語由来語「a-sá-lih（あっさり）」が人に対して使われるとき、どんな意味になる？",
        options: [
          "料理の味が薄い",
          "気前がいい・潔くて気持ちがいい",
          "すぐに諦める",
          "忘れっぽい"
        ],
        answerIndex: 1,
        explanation: "「a-sá-lih」は「細かいことを気にしない、気前がいい、潔い」という肯定的な褒め言葉"
      }
    },
    {
      id: "ch8",
      num: "08",
      stage: "practice",
      stageLabel: "Stage IV · 由来語・実践",
      title: "旅と暮らしの決まり文句 — 心を近づける一言",
      subtitle: "台湾の人情味（Jîn-tsîng-bī）に寄り添う、場面別の実践フレーズとコミュニケーションの心得",
      summary:
        "台湾を旅すると、見知らぬ旅人にも優しい**人情味（Jîn-tsîng-bī）**に触れる。文法が完璧でなくても、感謝・気遣い・おいしさの感動を台湾語で伝えれば場の空気がほぐれる。",
      points: [
        "**まず覚える5語**：`To-siā`（ありがとう）、`Pháinn-sè`（すみません）、`Hó-tsia̍h`（おいしい）、`Bô-iàu-kín`（大丈夫ですよ）、`Tsài-huē`（またね）",
        "**褒め言葉で距離を縮める**：料理には `Tsin hó-tsia̍h!`（真好食＝すごく美味しい）、ペットや雑貨には `Tsin kóo-tsui!`（真古錐＝すごく可愛い）、親切にされたら `Lí tsin hó-sim!`（你真好心＝本当に親切ですね）",
        "**別れ際の一言**：見送るときの `Sūn-hong!`（順風＝道中お気をつけて）や `Bān-bān-á kiânn!`（慢慢仔行＝ゆっくり気をつけて帰ってね）は台湾らしい優しさが伝わる",
        "**台湾華語と混ぜてもOK**：台湾では華語と台湾語を混ぜて話すのが日常。「這個真好食！」のように自然に混ぜて使える"
      ],
      tableHeaders: ["場面", "台湾語（漢字・臺羅）", "カタカナ目安", "意味・ひと言アドバイス"],
      tableRows: [
        ["謝る・声かけ", "歹勢 (Pháinn-sè)", "パインセー", "「すみません」も「恐縮です」もこれ一つで万能"],
        ["感謝を伝える", "足感謝 (Tsiok kám-siā)", "チオッ カムシャー", "「足（tsiok）」は若者も使う「めっちゃ・すごく」"],
        ["料理を絶賛", "真好食！ (Tsin hó-tsia̍h!)", "チン ホージアッ", "屋台のおかみさんに言うと笑顔でサービスしてくれることも"],
        ["相手を気遣う", "無要緊 (Bô-iàu-kín)", "ボーヤオキン", "「気にしないで」「大丈夫ですよ」の優しい返し"],
        ["見送る・応援", "加油！ (Ka-iû!) / 順風 (Sūn-hong)", "カーユー / スンホン", "応援は「カーユー」、旅の安全を祈るのは「スンホン」"]
      ],
      tip:
        "「我會曉講淡薄仔臺語（Guá ē-hiáu kóng tām-po̍h-á Tâi-gí＝台湾語を少し話せます）」と言うと、地元の人が喜んで新しい台湾語を教えてくれる",
      check: {
        question: "相手に謝られたとき、「気にしないで・大丈夫ですよ」と優しく返す台湾語はどれ？",
        options: [
          "真古錐 (Tsin kóo-tsui)",
          "無要緊 (Bô-iàu-kín)",
          "外濟錢 (Guā-tsē tsînn)",
          "食飽未 (Tsia̍h-pá--bē)"
        ],
        answerIndex: 1,
        explanation: "「無要緊（Bô-iàu-kín / ボーヤオキン）」は「たいしたことないよ、大丈夫だよ」という温かい返し"
      }
    }
  ];

  // 7 Living Tones (Traditional 8 classes; Tone 6 merged into Tone 2 in mainstream Taigi)
  const TONES = [
    {
      num: 1,
      name: "第1声（陰平）",
      mark: "無印 (a)",
      chao: "44",
      type: "舒声（長い）",
      sandhiTo: 7,
      sandhiLabel: "→ 第7声 (33)",
      duration: 0.44,
      checked: false,
      curve: [
        [0, 4.3],
        [0.5, 4.3],
        [1, 4.2]
      ],
      pairA: { hanzi: "東", tailo: "tang", meaning: "東（ひがし）" },
      pairB: { hanzi: "詩", tailo: "si", meaning: "詩（うた）" },
      desc: "高めの音域で平らに保つ音。日本語の平坦な高い音より少し張りを意識してキープする"
    },
    {
      num: 2,
      name: "第2声（陰上）",
      mark: "鋭アクセント (á)",
      chao: "51",
      type: "舒声（長い）",
      sandhiTo: 1,
      sandhiLabel: "→ 第1声 (44)",
      duration: 0.38,
      checked: false,
      curve: [
        [0, 5.0],
        [0.35, 4.3],
        [0.75, 2.3],
        [1, 1.2]
      ],
      pairA: { hanzi: "黨", tailo: "tóng", meaning: "党（とう）" },
      pairB: { hanzi: "死", tailo: "sí", meaning: "死ぬ" },
      desc: "最も高い所から一気に急降下する、メリハリのある声調。台湾華語の第4声に近い響き"
    },
    {
      num: 3,
      name: "第3声（陰去）",
      mark: "重アクセント (à)",
      chao: "21",
      type: "舒声（長い）",
      sandhiTo: 2,
      sandhiLabel: "→ 第2声 (51)",
      duration: 0.36,
      checked: false,
      curve: [
        [0, 2.2],
        [0.5, 1.5],
        [1, 1.0]
      ],
      pairA: { hanzi: "棟", tailo: "tòng", meaning: "棟（むね）" },
      pairB: { hanzi: "四", tailo: "sì", meaning: "4（よん）" },
      desc: "低い位置で始まり、さらに静かに沈み込む低い声調。力を抜いて低めに発音するのがコツ"
    },
    {
      num: 4,
      name: "第4声（陰入）",
      mark: "無印 + p/t/k/h",
      chao: "32ʔ",
      type: "入声（短い）",
      sandhiTo: 8,
      sandhiLabel: "p/t/k → 第8声 / -h → 第2声",
      duration: 0.19,
      checked: true,
      curve: [
        [0, 3.1],
        [0.6, 2.6],
        [1, 2.1]
      ],
      pairA: { hanzi: "督", tailo: "tok", meaning: "監督する" },
      pairB: { hanzi: "薛", tailo: "sih", meaning: "姓（薛）／閃く" },
      desc: "中〜低めの高さで始まり、語末の -p/-t/-k/-h で息を短く止める入声。第8声より低い位置で止まる"
    },
    {
      num: 5,
      name: "第5声（陽平）",
      mark: "曲アクセント (â)",
      chao: "24",
      type: "舒声（長い）",
      sandhiTo: 7,
      sandhiLabel: "→ 第7声 (通行) / 第3声 (泉州系)",
      duration: 0.46,
      checked: false,
      curve: [
        [0, 1.9],
        [0.35, 2.3],
        [0.75, 3.5],
        [1, 4.3]
      ],
      pairA: { hanzi: "銅", tailo: "tâng", meaning: "銅（どう）" },
      pairB: { hanzi: "時", tailo: "sî", meaning: "時（とき）" },
      desc: "低めから滑らかに尻上がりする上昇調。疑問の「えっ？」ほど急がず、ゆったり上げる"
    },
    {
      num: 7,
      name: "第7声（陽去）",
      mark: "マクロン (ā)",
      chao: "33",
      type: "舒声（長い）",
      sandhiTo: 3,
      sandhiLabel: "→ 第3声 (21)",
      duration: 0.44,
      checked: false,
      curve: [
        [0, 3.0],
        [0.5, 3.0],
        [1, 2.95]
      ],
      pairA: { hanzi: "洞", tailo: "tōng", meaning: "洞窟・穴" },
      pairB: { hanzi: "是", tailo: "sī", meaning: "〜である" },
      desc: "ちょうど真ん中の高さで平らに伸ばす声調。第1声（高い平ら）と聴き比べると違いが明確"
    },
    {
      num: 8,
      name: "第8声（陽入）",
      mark: "縦棒 (a̍ + p/t/k/h)",
      chao: "4ʔ",
      type: "入声（短い）",
      sandhiTo: 4,
      sandhiLabel: "p/t/k → 第4声 / -h → 第3声",
      duration: 0.18,
      checked: true,
      curve: [
        [0, 4.3],
        [0.65, 4.2],
        [1, 3.9]
      ],
      pairA: { hanzi: "毒", tailo: "to̍k", meaning: "毒（どく）" },
      pairB: { hanzi: "食", tailo: "tsia̍h", meaning: "食べる（超頻出！）" },
      desc: "高めの高さで短く切る入声。第4声より明らかに高く張りのある短い音で終わる"
    }
  ];

  // Real Taiwanese words for the interactive Tone Sandhi Analyzer
  const SANDHI_WORDS = [
    {
      id: "taiwan",
      hanzi: "台灣",
      tailo: "Tâi-uân",
      kana: "タイ・ウアン",
      jp: "台湾",
      note: "語頭の「臺（第5声）」が第7声（中平）へ変調し、語末の「灣（第5声）」だけが上昇調を保つ",
      syllables: [
        { hanzi: "臺", tailo: "Tâi", base: 5, surface: 7, role: "変調 (5→7)" },
        { hanzi: "灣", tailo: "uân", base: 5, surface: 5, role: "語末・本調" }
      ]
    },
    {
      id: "taipak",
      hanzi: "台北",
      tailo: "Tâi-pak",
      kana: "タイ・パッ",
      jp: "台北",
      note: "「臺（第5声→7）」が中平に落ち着き、語末の「北（第4声）」は低短の入声で止まる",
      syllables: [
        { hanzi: "臺", tailo: "Tâi", base: 5, surface: 7, role: "変調 (5→7)" },
        { hanzi: "北", tailo: "pak", base: 4, surface: 4, role: "語末・本調" }
      ]
    },
    {
      id: "hotsiah",
      hanzi: "好食",
      tailo: "hó-tsia̍h",
      kana: "ホー・ジアッ",
      jp: "おいしい",
      note: "「好（第2声・急降）」が第1声（高平）へ変調。「ホー↗」でなく高く平ら＋ジアッ（高短）と響く",
      syllables: [
        { hanzi: "好", tailo: "hó", base: 2, surface: 1, role: "変調 (2→1)" },
        { hanzi: "食", tailo: "tsia̍h", base: 8, surface: 8, role: "語末・本調" }
      ]
    },
    {
      id: "tsiahpng",
      hanzi: "食飯",
      tailo: "tsia̍h-pn̄g",
      kana: "ジア・プン",
      jp: "ごはんを食べる",
      note: "重要ルール。「食（第8声・-h終わり）」が変調すると -h が落ちて第3声（低降）になる",
      syllables: [
        { hanzi: "食", tailo: "tsia̍h", base: 8, surface: 3, role: "変調 (8-h→3)" },
        { hanzi: "飯", tailo: "pn̄g", base: 7, surface: 7, role: "語末・本調" }
      ]
    },
    {
      id: "tosia",
      hanzi: "多謝",
      tailo: "to-siā",
      kana: "トー・シャー",
      jp: "ありがとう",
      note: "第1声の「多」が第7声（中平）へ下がり、語末の「謝」も第7声なので全体が穏やかな中平の響きになる",
      syllables: [
        { hanzi: "多", tailo: "to", base: 1, surface: 7, role: "変調 (1→7)" },
        { hanzi: "謝", tailo: "siā", base: 7, surface: 7, role: "語末・本調" }
      ]
    },
    {
      id: "phainnse",
      hanzi: "歹勢",
      tailo: "pháinn-sè",
      kana: "パイン・セー",
      jp: "すみません・恐縮です",
      note: "「歹（第2声）」が第1声（高平）に変わり、語末「勢（第3声）」が低く落ちてメリハリのあるリズムになる",
      syllables: [
        { hanzi: "歹", tailo: "pháinn", base: 2, surface: 1, role: "変調 (2→1)" },
        { hanzi: "勢", tailo: "sè", base: 3, surface: 3, role: "語末・本調" }
      ]
    },
    {
      id: "boiaukin",
      hanzi: "無要緊",
      tailo: "bô-iàu-kín",
      kana: "ボー・ヤオ・キン",
      jp: "大丈夫・気にしないで",
      note: "3音節の好例。語末の「緊（第2声）」だけ本調で、前の2つは「5→7」「3→2」と連続変調する",
      syllables: [
        { hanzi: "無", tailo: "bô", base: 5, surface: 7, role: "変調 (5→7)" },
        { hanzi: "要", tailo: "iàu", base: 3, surface: 2, role: "変調 (3→2)" },
        { hanzi: "緊", tailo: "kín", base: 2, surface: 2, role: "語末・本調" }
      ]
    },
    {
      id: "loobahpng",
      hanzi: "魯肉飯",
      tailo: "lóo-bah-pn̄g",
      kana: "ロー・バー・プン",
      jp: "ルーローハン（台湾名物）",
      note: "「魯（2→1）」「肉（第4声-h→2、-h脱落）」「飯（7本調）」の3音節変調",
      syllables: [
        { hanzi: "魯", tailo: "lóo", base: 2, surface: 1, role: "変調 (2→1)" },
        { hanzi: "肉", tailo: "bah", base: 4, surface: 2, role: "変調 (4-h→2)" },
        { hanzi: "飯", tailo: "pn̄g", base: 7, surface: 7, role: "語末・本調" }
      ]
    },
    {
      id: "kootsui",
      hanzi: "古錐",
      tailo: "kóo-tsui",
      kana: "コー・ツイ",
      jp: "かわいい",
      note: "「古（2→1）」と「錐（1本調）」で、どちらも高平に揃い弾む響きになる",
      syllables: [
        { hanzi: "古", tailo: "kóo", base: 2, surface: 1, role: "変調 (2→1)" },
        { hanzi: "錐", tailo: "tsui", base: 1, surface: 1, role: "語末・本調" }
      ]
    },
    {
      id: "kaiu",
      hanzi: "加油",
      tailo: "ka-iû",
      kana: "カー・ユー",
      jp: "がんばれ！",
      note: "「加（1→7）」で中平に構え、「油（5本調）」で上昇する応援のリズム",
      syllables: [
        { hanzi: "加", tailo: "ka", base: 1, surface: 7, role: "変調 (1→7)" },
        { hanzi: "油", tailo: "iû", base: 5, surface: 5, role: "語末・本調" }
      ]
    },
    {
      id: "tailam",
      hanzi: "台南",
      tailo: "Tâi-lâm",
      kana: "タイ・ラム",
      jp: "台南（古都）",
      note: "「台灣」と同じ 5+5 の組み合わせ。「臺（5→7）」＋「南（5本調）」で上がる",
      syllables: [
        { hanzi: "臺", tailo: "Tâi", base: 5, surface: 7, role: "変調 (5→7)" },
        { hanzi: "南", tailo: "lâm", base: 5, surface: 5, role: "語末・本調" }
      ]
    },
    {
      id: "tsiahpabe",
      hanzi: "食飽未",
      tailo: "tsia̍h-pá--bē",
      kana: "ジア・パー・ベ",
      jp: "ごはん食べた？（挨拶）",
      note: "ダブルハイフン（--）の軽声ルール。「未」が軽声のため直前の「飽（2）」は本調を保ち、「食」だけ 8-h→3 へ変調する",
      syllables: [
        { hanzi: "食", tailo: "tsia̍h", base: 8, surface: 3, role: "変調 (8-h→3)" },
        { hanzi: "飽", tailo: "pá", base: 2, surface: 2, role: "軽声前・本調" },
        { hanzi: "未", tailo: "--bē", base: 7, surface: 3, role: "軽声（低く弱く）" }
      ]
    }
  ];

  // 16 Side-by-side comparisons: Taigi vs Taiwanese Mandarin
  const COMPARE_PHRASES = [
    { jp: "こんにちは", taigi: "你好", tailo: "Lí hó", taigiKana: "リー ホー", mandarin: "你好", pinyin: "Nǐ hǎo", tones: [1, 2], note: "親しい間柄では「食飽未？」も定番" },
    { jp: "おはよう", taigi: "敖早", tailo: "Gâu-tsá", taigiKana: "ガオ ツァー", mandarin: "早安", pinyin: "Zǎo'ān", tones: [7, 2], note: "朝の市場や公園でよく交わされる挨拶" },
    { jp: "ありがとう", taigi: "多謝 / 感謝", tailo: "To-siā / Kám-siā", taigiKana: "トーシャー / カムシャー", mandarin: "謝謝", pinyin: "Xièxie", tones: [7, 7], note: "より丁寧な感謝は「足感謝（Tsiok kám-siā）」" },
    { jp: "すみません", taigi: "歹勢", tailo: "Pháinn-sè", taigiKana: "パインセー", mandarin: "不好意思", pinyin: "Bù hǎoyìsi", tones: [1, 3], note: "台湾華語会話にも混ざる国民的フレーズ" },
    { jp: "大丈夫・気にしないで", taigi: "無要緊", tailo: "Bô-iàu-kín", taigiKana: "ボーヤオキン", mandarin: "沒關係", pinyin: "Méi guānxi", tones: [7, 2, 2], note: "「免客氣（Bián kheh-khì）」は「どういたしまして」" },
    { jp: "さようなら", taigi: "再會", tailo: "Tsài-huē", taigiKana: "ツァイフエ", mandarin: "再見 / 掰掰", pinyin: "Zàijiàn / Bāibāi", tones: [2, 7], note: "別れ際に手を振りながら使う" },
    { jp: "おいしい！", taigi: "好食", tailo: "Hó-tsia̍h", taigiKana: "ホージアッ", mandarin: "好吃", pinyin: "Hǎochī", tones: [1, 8], note: "「食べる」は台湾語では「食（tsia̍h）」" },
    { jp: "いくらですか？", taigi: "外濟錢？", tailo: "Guā-tsē tsînn?", taigiKana: "グアツェー チン？", mandarin: "多少錢？", pinyin: "Duōshǎo qián?", tones: [3, 3, 5], note: "市場では「這个外濟錢？」（これいくら？）が便利" },
    { jp: "これをください", taigi: "我欲這个", tailo: "Guá beh tsit ê", taigiKana: "グア ベッ ツィッエー", mandarin: "我要這個", pinyin: "Wǒ yào zhège", tones: [1, 8, 8, 5], note: "指差ししながら使えば屋台注文も完璧" },
    { jp: "持ち帰り", taigi: "紮走 / 外帶", tailo: "Tsah-tsáu / Guā-tài", taigiKana: "ツァッ ツァオ", mandarin: "外帶", pinyin: "Wàidài", tones: [2, 2], note: "店内飲食は「內用（Lāi-iōng / Nèiyòng）」" },
    { jp: "かわいい", taigi: "古錐", tailo: "Kóo-tsui", taigiKana: "コーツイ", mandarin: "可愛", pinyin: "Kě'ài", tones: [1, 1], note: "子ども・動物・雑貨を褒めるときの鉄板表現" },
    { jp: "すごい！最高！", taigi: "讚！ / 真敖", tailo: "Tsàn! / Tsin gâu", taigiKana: "ツァン！ / チン ガオ", mandarin: "讚！ / 好厲害", pinyin: "Zàn! / Hǎo lìhai", tones: [3], note: "台湾Facebookの「いいね」ボタンも「讚」" },
    { jp: "わかります", taigi: "知影", tailo: "Tsai-iánn", taigiKana: "ツァイヤン", mandarin: "知道", pinyin: "Zhīdào", tones: [7, 2], note: "わからない時は「毋知影（M̄ tsai-iánn）」" },
    { jp: "ちょっと待って", taigi: "等一下", tailo: "Tán--tsi̍t-ē", taigiKana: "タン ツィッエー", mandarin: "等一下", pinyin: "Děng yīxià", tones: [2, 3, 3], note: "漢字は同じでも発音が大きく異なる" },
    { jp: "がんばれ！", taigi: "加油", tailo: "Ka-iû", taigiKana: "カーユー", mandarin: "加油", pinyin: "Jiāyóu", tones: [7, 5], note: "スポーツ観戦や日常の応援で頻出" },
    { jp: "トイレはどこ？", taigi: "便所佇佗位？", tailo: "Piān-sóo tī tó-uī?", taigiKana: "ビエンソー ティ トーウイ？", mandarin: "洗手間在哪裡？", pinyin: "Xǐshǒujiān zài nǎlǐ?", tones: [3, 2, 3, 1, 7], note: "台湾語では「便所（piān-sóo）」もごく普通の丁寧な語" }
  ];

  const PHRASE_CATEGORIES = [
    { id: "greeting", label: "あいさつ・感謝" },
    { id: "food", label: "夜市・グルメ注文" },
    { id: "travel", label: "買い物・移動" },
    { id: "emotion", label: "気持ち・褒め言葉" },
    { id: "loanwords", label: "日本語由来語" },
    { id: "flashcards", label: "フラッシュカード特訓" }
  ];

  // 42 Practical Taiwanese Phrases
  const PHRASES = [
    // Greeting
    { id: "p01", cat: "greeting", hanzi: "你好", tailo: "Lí hó", kana: "リー ホー", jp: "こんにちは", sandhi: "2→1 · 2", tones: [1, 2], tip: "初対面や丁寧な場面で使える基本の挨拶" },
    { id: "p02", cat: "greeting", hanzi: "敖早", tailo: "Gâu-tsá", kana: "ガオ ツァー", jp: "おはようございます", sandhi: "5→7 · 2", tones: [7, 2], tip: "直訳は「早起きでお上手ですね」。朝の散歩や朝食屋で使う" },
    { id: "p03", cat: "greeting", hanzi: "食飽未？", tailo: "Tsia̍h-pá--bē?", kana: "ジアッパーベー？", jp: "ごはん食べた？（元気？）", sandhi: "8-h→3 · 2 · 軽", tones: [3, 2, 3], tip: "台湾で最も親しみのある挨拶。返事は「食飽矣（Tsia̍h-pá--ah＝食べたよ）」" },
    { id: "p04", cat: "greeting", hanzi: "多謝", tailo: "To-siā", kana: "トー シャー", jp: "ありがとう", sandhi: "1→7 · 7", tones: [7, 7], tip: "日常で最もよく使う感謝の言葉。語尾を少し伸ばすと自然" },
    { id: "p05", cat: "greeting", hanzi: "足感謝", tailo: "Tsiok kám-siā", kana: "チオッ カムシャー", jp: "本当にありがとう", sandhi: "4→8 · 2→1 · 7", tones: [8, 1, 7], tip: "「足（tsiok）」は「とても・すごく」。心を込めたお礼に" },
    { id: "p06", cat: "greeting", hanzi: "歹勢", tailo: "Pháinn-sè", kana: "パイン セー", jp: "すみません・恐縮です", sandhi: "2→1 · 3", tones: [1, 3], tip: "人混みを通るとき、店員を呼ぶとき、軽く謝るときに万能" },
    { id: "p07", cat: "greeting", hanzi: "無要緊", tailo: "Bô-iàu-kín", kana: "ボー ヤオ キン", jp: "大丈夫・気にしないで", sandhi: "5→7 · 3→2 · 2", tones: [7, 2, 2], tip: "相手が「歹勢」と謝ったときの優しい返し" },
    { id: "p08", cat: "greeting", hanzi: "再會", tailo: "Tsài-huē", kana: "ツァイ フエ", jp: "さようなら・またね", sandhi: "3→2 · 7", tones: [2, 7], tip: "店を出るときや友人との別れ際に" },
    { id: "p09", cat: "greeting", hanzi: "順風", tailo: "Sūn-hong", kana: "スン ホン", jp: "お気をつけて（よい旅を）", sandhi: "7→3 · 1", tones: [3, 1], tip: "追い風を祈る別れの言葉。旅人を見送るときに使う" },

    // Food & Night Market
    { id: "p10", cat: "food", hanzi: "真好食！", tailo: "Tsin hó-tsia̍h!", kana: "チン ホー ジアッ", jp: "すごくおいしい！", sandhi: "1→7 · 2→1 · 8", tones: [7, 1, 8], tip: "屋台や食堂の店主に言うと喜ばれる一言" },
    { id: "p11", cat: "food", hanzi: "我欲這个", tailo: "Guá beh tsit ê", kana: "グア ベッ ツィッエー", jp: "これをください", sandhi: "2→1 · 4→8 · 4→8 · 5", tones: [1, 8, 8, 5], tip: "メニューや料理を指差しながら言う" },
    { id: "p12", cat: "food", hanzi: "一个／兩個", tailo: "Tsi̍t ê / Nn̄g ê", kana: "ツィッエー / ヌンエー", jp: "1つ／2つ", sandhi: "8→4·5 / 7→3·5", tones: [4, 5], tip: "個数を指で示しながら伝えると夜市でスムーズ" },
    { id: "p13", cat: "food", hanzi: "莫囥芳菜", tailo: "Mài khǹg iân-sui", kana: "マイ クン イェンスイ", jp: "パクチーを入れないで", sandhi: "3→2 · 3→2 · 5→7 · 1", tones: [2, 2, 7, 1], tip: "パクチー（芫荽 iân-sui）が苦手な人の必須表現" },
    { id: "p14", cat: "food", hanzi: "莫傷薟", tailo: "Mài siunn hiam", kana: "マイ シウン ヒアム", jp: "あまり辛くしないで", sandhi: "3→2 · 1→7 · 1", tones: [2, 7, 1], tip: "辛いのが苦手なときに。辛口が好きなら「加薟（ke hiam）」" },
    { id: "p15", cat: "food", hanzi: "紮走（外帶）", tailo: "Tsah-tsáu", kana: "ツァッ ツァオ", jp: "持ち帰りで", sandhi: "4-h→2 · 2", tones: [2, 2], tip: "ホテルでゆっくり食べたいときに。店内で食べるのは「佇遮食（Tī tsia tsia̍h）」" },
    { id: "p16", cat: "food", hanzi: "魯肉飯", tailo: "Lóo-bah-pn̄g", kana: "ロー バー プン", jp: "ルーローハン", sandhi: "2→1 · 4-h→2 · 7", tones: [1, 2, 7], tip: "甘辛い豚バラそぼろご飯。南部では「肉燥飯（bah-sò-pn̄g）」とも呼ぶ" },
    { id: "p17", cat: "food", hanzi: "蚵仔煎", tailo: "Ô-á-tsian", kana: "オー アー ツィェン", jp: "牡蠣オムレツ", sandhi: "5→7 · 2→1 · 1", tones: [7, 1, 1], tip: "小粒の牡蠣とモチモチのさつまいも粉生地を焼いた夜市名物。" },
    { id: "p18", cat: "food", hanzi: "結帳（算錢）", tailo: "Sǹg-tsînn", kana: "スン チン", jp: "お会計お願いします", sandhi: "3→2 · 5", tones: [2, 5], tip: "「頭家，算錢！（Thâu-ke, sǹg-tsînn!＝大将、お会計！）」と言うと通っぽい" },

    // Travel & Shopping
    { id: "p19", cat: "travel", hanzi: "外濟錢？", tailo: "Guā-tsē tsînn?", kana: "グアツェー チン？", jp: "いくらですか？", sandhi: "7→3 · 7→3 · 5", tones: [3, 3, 5], tip: "市場や値札のない屋台で使う基本フレーズ" },
    { id: "p20", cat: "travel", hanzi: "會使較俗無？", tailo: "Ē-sái khah sio̍k--bô?", kana: "エーサイ カッシオッボー？", jp: "少し安くなりますか？", sandhi: "7→3 · 2 · 4-h→2 · 8 · 軽", tones: [3, 2, 2, 8, 3], tip: "伝統市場や衣料品店で聞いてみる（飲食店では値引き交渉しない）" },
    { id: "p21", cat: "travel", hanzi: "便所佇佗位？", tailo: "Piān-sóo tī tó-uī?", kana: "ビエンソー ティ トーウイ？", jp: "トイレはどこですか？", sandhi: "7→3 · 2 · 7→3 · 2→1 · 7", tones: [3, 2, 3, 1, 7], tip: "「佇佗位（tī tó-uī）」は「どこにありますか？」の万能型。" },
    { id: "p22", cat: "travel", hanzi: "我是日本人", tailo: "Guá sī Ji̍t-pún-lâng", kana: "グア シー ジップンラン", jp: "私は日本人です", sandhi: "2→1 · 7→3 · 8→4 · 2→1 · 5", tones: [1, 3, 4, 1, 5], tip: "自己紹介の決定版。台湾には日本人に親しみを持つ人が多い" },
    { id: "p23", cat: "travel", hanzi: "我聽無", tailo: "Guá thiann bô", kana: "グア ティアン ボー", jp: "聞き取れません・わかりません", sandhi: "2→1 · 1→7 · 5", tones: [1, 7, 5], tip: "早口でわからないとき、こう伝えるとゆっくり言い直してくれる" },
    { id: "p24", cat: "travel", hanzi: "請講較慢咧", tailo: "Tshiánn kóng khah bān--leh", kana: "チアン コン カッ バン レ", jp: "もう少しゆっくり話してください", sandhi: "2→1 · 2 · 4-h→2 · 7 · 軽", tones: [1, 2, 2, 7, 3], tip: "学習中の強い味方。「較慢（khah bān）」は「もっとゆっくり」" },
    { id: "p25", cat: "travel", hanzi: "等一下", tailo: "Tán--tsi̍t-ē", kana: "タン ツィッエー", jp: "ちょっと待って", sandhi: "2 · 軽 · 軽", tones: [2, 3, 3], tip: "お金を出すときや写真を撮りたいときの一言" },
    { id: "p26", cat: "travel", hanzi: "頭家／頭家娘", tailo: "Thâu-ke / Thâu-ke-niû", kana: "タオケー / タオケーニウ", jp: "店主さん／おかみさん", sandhi: "5→7 · 1", tones: [7, 1], tip: "屋台や個人商店の店主を呼ぶ、親しみと敬意のある呼び方" },

    // Emotion & Praise
    { id: "p27", cat: "emotion", hanzi: "真古錐！", tailo: "Tsin kóo-tsui!", kana: "チン コー ツイ", jp: "すごくかわいい！", sandhi: "1→7 · 2→1 · 1", tones: [7, 1, 1], tip: "猫・犬・子ども・可愛い雑貨を見たときの定番表現" },
    { id: "p28", cat: "emotion", hanzi: "讚！", tailo: "Tsàn!", kana: "ツァン！", jp: "いいね！最高！", sandhi: "3", tones: [3], tip: "親指を立てて「Tsàn!」と言うと決まる" },
    { id: "p29", cat: "emotion", hanzi: "真敖！", tailo: "Tsin gâu!", kana: "チン ガオ！", jp: "すごく上手！すごい！", sandhi: "1→7 · 5", tones: [7, 5], tip: "相手の腕前や才能を褒める賛辞" },
    { id: "p30", cat: "emotion", hanzi: "真歡喜", tailo: "Tsin huann-hí", kana: "チン フアン ヒー", jp: "とてもうれしい", sandhi: "1→7 · 1→7 · 2", tones: [7, 7, 2], tip: "「歡喜（huann-hí）」は温かく晴れやかな喜びを表す" },
    { id: "p31", cat: "emotion", hanzi: "我愛台灣", tailo: "Guá ài Tâi-uân", kana: "グア アイ タイワン", jp: "台湾が大好きです", sandhi: "2→1 · 3→2 · 5→7 · 5", tones: [1, 2, 7, 5], tip: "台湾愛をストレートに伝える一言" },
    { id: "p32", cat: "emotion", hanzi: "加油！", tailo: "Ka-iû!", kana: "カー ユー！", jp: "がんばれ！", sandhi: "1→7 · 5", tones: [7, 5], tip: "語源は油を注ぐ（燃料補給）。励ましの定番" },
    { id: "p33", cat: "emotion", hanzi: "真正？", tailo: "Tsin-tsiànn?", kana: "チン ツィアン？", jp: "本当に？マジで？", sandhi: "1→7 · 3", tones: [7, 3], tip: "会話の相槌。疑問調で少し上げ気味に" },
    { id: "p34", cat: "emotion", hanzi: "袂䆀", tailo: "Bē-bái", kana: "ベー バイ", jp: "悪くないね・なかなかいいね", sandhi: "7→3 · 2", tones: [3, 2], tip: "直訳は「悪くない」。台湾人好みの控えめな高評価" },

    // Japanese Loanwords
    { id: "p35", cat: "loanwords", hanzi: "pháng（パン）", tailo: "pháng", kana: "パン", jp: "パン", sandhi: "2", tones: [2], tip: "日本語「パン」由来。強い有気音（ph）で高い第2声で発音" },
    { id: "p36", cat: "loanwords", hanzi: "便當", tailo: "piān-tong", kana: "ビエン トン", jp: "お弁当", sandhi: "7→3 · 1", tones: [3, 1], tip: "台湾の駅弁（台鐵便當）や弁当文化に根付いた定番語" },
    { id: "p37", cat: "loanwords", hanzi: "oo-tóo-bái", tailo: "oo-tóo-bái", kana: "オートーバイ", jp: "オートバイ・原付", sandhi: "1→7 · 2→1 · 2", tones: [7, 1, 2], tip: "台湾の街を走るスクーターを指す最も自然な台湾語" },
    { id: "p38", cat: "loanwords", hanzi: "黑輪", tailo: "oo-lián", kana: "オー リェン", jp: "おでん・練り物", sandhi: "1→7 · 2", tones: [7, 2], tip: "屋台やコンビニでおなじみ。高雄などでは炭火焼きの黒輪も絶品" },
    { id: "p39", cat: "loanwords", hanzi: "khi-móo-tsih", tailo: "khi-móo-tsih", kana: "キモーチッ", jp: "気持ち・気分", sandhi: "1→7 · 2→1 · 4", tones: [7, 1, 4], tip: "「khi-móo-tsih tsin hó（気分最高）」のように日常で使う" },
    { id: "p40", cat: "loanwords", hanzi: "a-sá-lih", tailo: "a-sá-lih", kana: "アッサリッ", jp: "気前がいい・さっぱりした性格", sandhi: "1→7 · 2→1 · 4", tones: [7, 1, 4], tip: "日本語の「あっさり」から転じて「潔く太っ腹」という褒め言葉に" },
    { id: "p41", cat: "loanwords", hanzi: "ùn-tsiàng", tailo: "ùn-tsiàng", kana: "ウン チャン", jp: "運転手さん", sandhi: "3→2 · 3", tones: [2, 3], tip: "タクシーやバスの運転手への親しみある呼びかけ" },
    { id: "p42", cat: "loanwords", hanzi: "bì-luh", tailo: "bì-luh", kana: "ビールッ", jp: "ビール", sandhi: "3→2 · 4", tones: [2, 4], tip: "熱炒（台湾式居酒屋）で「臺灣 bì-luh（台湾ビール）」と乾杯" }
  ];

  // 6 Taiwanese Culture Pillars
  const CULTURE_PILLARS = [
    {
      id: "nightmarket",
      tag: "IĀ-TSHĪ · 食文化",
      title: "夜市と外食文化（Iā-tshī）",
      lead:
        "台湾の夜は夜市（Iā-tshī）から始まる。台北の士林・饒河街、台中の逢甲、台南の花園、高雄の六合・瑞豊など、毎晩赤提灯の下に人が集まり、少量ずつ食べ歩きながら家族や友人と過ごすのが台湾流。",
      highlights: [
        {
          title: "朝食屋（早餐店）と外食の日常",
          tailo: "Tsá-tǹg（早頓）",
          desc: "台湾では朝も外食やテイクアウトが一般的。蛋餅（台湾クレープ）、豆漿（豆乳）、飯糰（台湾おにぎり）で一日が始まる"
        },
        {
          title: "小吃（Sió-tsia̍h）の奥深さ",
          tailo: "魯肉飯・蚵仔煎・臭豆腐・豆花",
          desc: "「小吃」は軽食・B級グルメの総称。一皿30〜80元ほどで、何十年も続く老舗の職人技が味わえる"
        },
        {
          title: "熱炒（Jia̍t-tshá）— 台湾式居酒屋",
          tailo: "百元熱炒",
          desc: "強火で一気に炒める海鮮や空芯菜が100元前後から。冷蔵庫から自分で台湾ビールを取り出して乾杯する開放的な社交場"
        },
        {
          title: "屋台での注文のコツ",
          tailo: "點菜單（注文票）",
          desc: "テーブルの記入式メニューに「正」の字や数字を書き、テーブル番号を添えて店員に渡す。先払い・後払いは店による"
        }
      ],
      tip:
        "夜市はゴミ箱が少ない所もあるため、小さなビニール袋とウェットティッシュがあると食べ歩きが快適"
    },
    {
      id: "tea",
      tag: "TÊ-GĒ · 茶文化",
      title: "高山烏龍茶とドリンクスタンド（手搖飲）",
      lead:
        "台湾は世界屈指の烏龍茶の産地。標高1,000m超の霧深い山で育つ阿里山・梨山の高山茶から、ウンカが噛むことで蜂蜜のような香りを生む東方美人茶まで多彩。街角には「手搖飲（ドリンクスタンド）」がコンビニ並みに並び、伝統とポップカルチャーが共存する。",
      highlights: [
        {
          title: "台湾四大銘茶を知る",
          tailo: "高山茶・凍頂烏龍・東方美人・文山包種",
          desc: "軽発酵で花のような香りの包種茶・高山茶、香ばしく焙煎した凍頂烏龍茶、紅茶に近い甘みの東方美人茶など、発酵度で表情が変わる"
        },
        {
          title: "工夫茶（功夫茶）と聞香杯",
          tailo: "Phàu-tê（泡茶）",
          desc: "小さな茶壺（急須）にたっぷりの茶葉を入れ、何煎も味と香りの変化を味わう。細長い「聞香杯」で香りを楽しむのも台湾発祥の作法"
        },
        {
          title: "タピオカミルクティーの故郷",
          tailo: "珍珠奶茶（Tin-tsu gû-ling-tê）",
          desc: "1980年代に台中（春水堂）や台南（翰林茶館）で誕生したとされる台湾発の文化。今は無糖ストレート茶やフルーツティーも人気"
        },
        {
          title: "甘さ・氷の細かなカスタム",
          tailo: "微糖（30%）・微冰（少なめ）",
          desc: "ドリンクスタンドでは「全糖・少糖・半糖・微糖・無糖」と氷の量を指定するのが常識。下のカスタムツールで注文文を作れる"
        }
      ],
      tip:
        "茶屋は試飲を勧めてくれることも多い。迷ったら「無糖（bô-thn̂g）」で茶葉本来の甘みと香りを味わう"
    },
    {
      id: "temple",
      tag: "BIŌ-Ú · 信仰と歳時記",
      title: "廟宇（お寺）・媽祖信仰と年中行事",
      lead:
        "台湾の街には、極彩色の龍が屋根を舞う「廟（Biō）」が暮らしのすぐそばにある。道教・仏教・民間信仰が融け合い、海の女神「媽祖（Má-tsóo）」、縁結びの「月下老人」、商売の神「関聖帝君」などが地域の拠り所になっている。",
      highlights: [
        {
          title: "媽祖（Má-tsóo）巡行の熱気",
          tailo: "大甲媽祖繞境",
          desc: "毎年旧暦3月の大甲鎮瀾宮の媽祖巡行は、数百キロを9日間歩く世界的な宗教祝祭。沿道では住民が無料で食事を振る舞う"
        },
        {
          title: "擲筊（Poa̍h-pue／ポエ占い）",
          tailo: "聖筊・笑筊・陰筊",
          desc: "三日月形の赤い木片2つを床に落とし、神様から「Yes／No」の返事をもらう伝統的な作法。下のシミュレーターで体験できる"
        },
        {
          title: "春節と元宵節のランタン",
          tailo: "過年（Kuè-nî）＆平溪天燈",
          desc: "旧正月（春節）は赤い春聯を門に貼り、家族で囲炉裏を囲む。15日目の元宵節には平溪で願いを書いた天燈（ランタン）を夜空へ放つ"
        },
        {
          title: "中秋節の「路上BBQ」文化",
          tailo: "中秋烤肉",
          desc: "旧暦8月15日の中秋節は月餅と文旦を食べるほか、家の前や公園で家族総出のバーベキュー（烤肉）をするのが台湾ならではの風物詩"
        }
      ],
      tip:
        "廟の参拝は「右（龍門）から入り、左（虎門）から出る」のが基本（建物の内側から見て左が龍・右が虎なので、参拝者から見ると右側入口＝龍門）。敷居は踏まずにまたぐ。"
    },
    {
      id: "daily",
      tag: "SENG-UA̍H · 暮らしとマナー",
      title: "人情味（Jîn-tsîng-bī）と台湾の生活ルール",
      lead:
        "親切でフレンドリーな「人情味」と、ユニークな日常ルールが交差する台湾の街。日本と似て少し違う生活習慣を知ると、滞在がスムーズになる。",
      highlights: [
        {
          title: "MRT（地下鉄）車内は飲食厳禁！",
          tailo: "禁止飲食（罰金あり）",
          desc: "台北・高雄などのMRTは改札内の黄色い線を越えた瞬間から、水・ガム・飴も含め一切の飲食が禁止（最大7,500元の罰金）。徹底されているため車内は清潔"
        },
        {
          title: "音楽が流れるゴミ収集車",
          tailo: "『乙女の祈り』『エリーゼのために』",
          desc: "夕方になると街角からピアノ曲が響く。住民が一斉にゴミ袋を持って駆け寄る光景は台湾の日常"
        },
        {
          title: "レシート宝くじ（統一發票）",
          tailo: "最高賞金1,000万元！",
          desc: "台湾でもらえるレシートには8桁の抽選番号が印字されている。奇数月の25日に当選発表があり、旅行者も当選可能（寄付箱に入れるのも人気）"
        },
        {
          title: "圧倒的なバイク（機車）社会",
          tailo: "機車瀑布",
          desc: "通勤ラッシュの橋を埋め尽くすバイクの波は圧巻。歩行者は信号が青でも右左折してくるバイクに注意し、歩道（騎樓＝アーケード）を歩く"
        }
      ],
      tip:
        "台湾のコンビニ（セブン・ファミマ等）は街のインフラ。茶葉蛋（煮卵）、悠遊卡（EasyCard）のチャージ、トイレ、宅配、カフェまで24時間使える"
    },
    {
      id: "history",
      tag: "LI̍K-SÚ · 多文化と建築",
      title: "多文化の歴史と老街・建築美",
      lead:
        "台湾はオーストロネシア語族の原住民族が数千年暮らしてきた島で、17世紀以降はオランダ・スペイン・鄭氏政権・清朝・日本統治時代・戦後中華民国と多様な文化が重なった。その歴史は今も街の建築と言葉に刻まれている。",
      highlights: [
        {
          title: "原住民族の豊かな言語と文化",
          tailo: "アミ・タイヤル・パイワンなど16民族",
          desc: "東部の花蓮・台東や中央山脈を中心に、独自の言語・織物・歌・豊年祭を受け継ぐ原住民族文化は、台湾アイデンティティの柱"
        },
        {
          title: "大航海時代と古都・台南",
          tailo: "安平古堡（ゼーランディア城）",
          desc: "1624年にオランダ東インド会社が築いた要塞跡や淡水の紅毛城など、ヨーロッパ勢力との交錯を物語る赤煉瓦の史跡が残る"
        },
        {
          title: "日本統治時代の近代建築リノベ",
          tailo: "総統府・林百貨・宮原眼科・華山1914",
          desc: "辰野金吾門下の建築家らが手がけた赤煉瓦建築や木造駅舎、酒造工場跡が取り壊されず、美術館・カフェ・文創スポットとして蘇っている"
        },
        {
          title: "台湾マジョリカタイル（花磚）",
          tailo: "臺灣花磚博物館（嘉義）",
          desc: "1920〜30年代に台湾の富豪邸宅を彩った装飾タイル。牡丹や果物など吉祥文様が描かれ、現代の台湾デザインにも影響している"
        }
      ],
      tip:
        "台北の「迪化街（Tia̍k-huà-ke）」や台南の「神農街」では、清代の町家・バロック風の装飾看板・現代のクラフトショップが1本の通りに共存する"
    },
    {
      id: "popculture",
      tag: "BÛN-TSHÒNG · 映画・音楽・文創",
      title: "台湾映画・台語ポップと文創カルチャー",
      lead:
        "耳から台湾語を吸収するなら音楽と映画。現代の台湾ではインディーズバンドがロックやシティポップを台湾語で歌い、「台語」は若者にとっても誇り高くおしゃれな表現になっている。",
      highlights: [
        {
          title: "台湾語の名曲で耳を鍛える",
          tailo: "江蕙・五月天（Mayday）・茄子蛋・拍謝少年",
          desc: "国民的歌姫・江蕙の『家後』、五月天の『志明與春嬌』、茄子蛋（EggPlantEgg）の『浪子回頭』などは、台湾語の情感とメロディを味わうのに最適"
        },
        {
          title: "台湾ニューシネマと現代映画",
          tailo: "侯孝賢・楊德昌・魏德聖",
          desc: "『悲情城市』『牯嶺街少年殺人事件』『海角七號』『KANO』など、台湾の多言語社会（台湾語・華語・日本語）が響く名作"
        },
        {
          title: "文創パークと独立書店",
          tailo: "華山1914・松山文創・誠品書店",
          desc: "工場跡を再生したクリエイティブ拠点や、夜遅くまで開く大型書店「誠品書店」など、デザイン・雑貨・本のカルチャーが街に息づく"
        },
        {
          title: "台湾語ポッドキャスト＆YouTube",
          tailo: "公視臺語台（PTS Taigi）",
          desc: "台湾の公共テレビには台湾語専門チャンネル「公視臺語台」があり、ニュース・ドラマ・子ども向けアニメで生きた台湾語に触れられる"
        }
      ],
      tip:
        "台湾語の歌は「臺羅字幕」や漢字歌詞を追いながら口ずさむと、変調のリズムが身につく"
    }
  ];

  // Drink Stand Customizer Data
  const DRINK_OPTIONS = {
    bases: [
      { id: "oolong", jp: "高山烏龍茶", zh: "高山烏龍茶", taigi: "Ko-san Oo-liông-tê", kana: "コーサン オーリョンテー" },
      { id: "boba", jp: "タピオカミルクティー", zh: "珍珠奶茶", taigi: "Tin-tsu gû-ling-tê", kana: "ティンツゥ グーリンテー" },
      { id: "four", jp: "四季春茶（すっきり花香）", zh: "四季春青茶", taigi: "Sù-kuì-tshun tshinn-tê", kana: "スークイツン チンテー" },
      { id: "black", jp: "日月潭紅茶ミルクティー", zh: "鮮奶茶", taigi: "Sian-ling-tê", kana: "シェンリンテー" },
      { id: "winter", jp: "冬瓜レモン", zh: "冬瓜檸檬", taigi: "Tang-kue lê-bóng", kana: "タングエ レーボン" }
    ],
    sweetness: [
      { id: "0", jp: "無糖（0%）", zh: "無糖", taigi: "Bô-thn̂g", kana: "ボートゥン" },
      { id: "30", jp: "微糖（30%・人気No.1）", zh: "微糖", taigi: "Bî-thn̂g", kana: "ビートゥン" },
      { id: "50", jp: "半糖（50%）", zh: "半糖", taigi: "Puànn-thn̂g", kana: "プアントゥン" },
      { id: "70", jp: "少糖（70%）", zh: "少糖", taigi: "Tsió-thn̂g", kana: "ツィオトゥン" },
      { id: "100", jp: "全糖（100%・定番甘口）", zh: "全糖", taigi: "Tsìng-siông thn̂g", kana: "ツィンション トゥン" }
    ],
    ice: [
      { id: "noice", jp: "去冰（氷なし・冷たい）", zh: "去冰", taigi: "Khì-ping", kana: "キーピン" },
      { id: "less", jp: "微冰（氷少なめ・おすすめ）", zh: "微冰", taigi: "Bî-ping", kana: "ビーピン" },
      { id: "half", jp: "少冰（氷やや少なめ）", zh: "少冰", taigi: "Tsió-ping", kana: "ツィオピン" },
      { id: "normal", jp: "正常冰（標準）", zh: "正常冰", taigi: "Tsìng-siông ping", kana: "ツィンション ピン" },
      { id: "hot", jp: "熱的（ホット）", zh: "熱的", taigi: "Sio--ê", kana: "ショーエー" }
    ],
    toppings: [
      { id: "none", jp: "トッピングなし", zh: "", taigi: "", kana: "" },
      { id: "boba", jp: "＋タピオカ（珍珠）", zh: "加珍珠", taigi: "ke hún-înn", kana: "ケー フンイン" },
      { id: "aiyu", jp: "＋愛玉ゼリー（愛玉）", zh: "加愛玉", taigi: "ke ò-giô", kana: "ケー オーギョー" },
      { id: "pudding", jp: "＋プリン（布丁）", zh: "加布丁", taigi: "ke pòo-ting", kana: "ケー ポーティン" },
      { id: "grass", jp: "＋仙草ゼリー（仙草）", zh: "加仙草", taigi: "ke sian-tsháu", kana: "ケー シェンツァオ" }
    ]
  };

  // 9 Major Cities & Regions of Taiwan
  const CITIES = [
    {
      id: "taipei",
      region: "north",
      regionLabel: "北部",
      nameJp: "台北",
      hanzi: "臺北",
      tailo: "Tâi-pak",
      kana: "タイ・パッ",
      x: 214,
      y: 70,
      labelDx: -46,
      labelDy: -8,
      tagline: "歴史ある老街と最先端の都市機能が交差する台湾の首都",
      access: "桃園国際空港から空港MRT快速で約35分／松山空港から市内中心部まで約15分",
      languageNote: "台湾華語が最も優勢だが、迪化街・龍山寺・伝統市場では台湾語が飛び交う。北部（台北）の台湾語は「泉州系」の響きがやや強く、「煮（tsú）」「魚（hî）」などに地域差が出る",
      summary:
        "超高層ビル台北101と、清代から続く漢方・乾物問屋街「迪化街」や荘厳な「龍山寺」がMRTで数駅のうちにつながるコンパクトな国際都市。24時間活気ある夜市、故宮博物院の至宝、洗練されたカフェや独立書店が旅人を惹きつける。",
      spots: [
        "台北101 & 象山（夕暮れの絶景パノラマ）",
        "国立故宮博物院（翠玉白菜・肉形石など中華芸術の殿堂）",
        "迪化街・大稻埕（赤煉瓦の問屋街と霞海城隍廟の縁結び）",
        "龍山寺・剝皮寮歴史街区・華山1914文創園区"
      ],
      gourmet: [
        "小籠包（鼎泰豐をはじめ名店揃い）",
        "牛肉麵（紅焼・清燉の奥深い一杯）",
        "饒河街夜市の胡椒餅（Hôo-tsio-piánn）"
      ],
      seasonTip: "ベストシーズンは10〜4月。冬は霧雨が多いので折りたたみ傘と薄手の羽織があると安心"
    },
    {
      id: "newtaipei",
      region: "north",
      regionLabel: "北部",
      nameJp: "新北（九份・淡水）",
      hanzi: "新北・九份",
      tailo: "Sin-pak / Kiú-hūn",
      kana: "シンパッ / キウフン",
      x: 244,
      y: 54,
      labelDx: 12,
      labelDy: -8,
      tagline: "赤提灯のノスタルジック山街・九份と、夕日沈む港町・淡水",
      access: "台北駅から九份へ直通バス約60〜75分／淡水へはMRT淡水信義線で約40分",
      languageNote: "九份・金山・淡水などの海辺や山間部では、地元の高齢世代を中心に台湾語が日常的に話されている",
      summary:
        "台北市を囲む台湾最大人口の直轄市。かつて金鉱の町として栄えた九份（Kiú-hūn）の急な石段と茶楼、願いを空へ飛ばす平溪・十分の天燈（ランタン）、オランダ時代の紅毛城と夕景が美しい淡水（Tām-tsuí）など、日帰り名所が多い。",
      spots: [
        "九份老街（阿妹茶樓周辺の赤提灯と海を見下ろす茶藝館）",
        "平溪・十分老街（線路の上から上げる天燈・ランタン体験）",
        "淡水老街・紅毛城（台湾八景のひとつ・淡水の夕日）",
        "野柳地質公園（奇岩「クイーンズヘッド」が並ぶ海岸線）"
      ],
      gourmet: [
        "芋圓（Ōo-înn＝九份名物のモチモチタロイモ団子スイーツ）",
        "淡水阿給（A-geh＝日本語「油揚げ」由来の春雨詰め揚げ）",
        "草仔粿（Tsháu-á-kué＝よもぎ餅風の伝統おやつ）"
      ],
      seasonTip: "九份は雨が多い山あいの街。夕方17時前後に着くと、薄暮に提灯が灯る時間帯を楽しめる"
    },
    {
      id: "yilan",
      region: "east",
      regionLabel: "東部・北東",
      nameJp: "宜蘭",
      hanzi: "宜蘭",
      tailo: "Gî-lân",
      kana: "ギー・ラン",
      x: 246,
      y: 102,
      labelDx: 14,
      labelDy: 4,
      tagline: "温泉・田園・伝統芸能が息づく、台北の奥座敷",
      access: "台北から高速バス（雪山トンネル経由）で約50〜60分／台鐵特急で約70分",
      languageNote: "「宜蘭腔」と呼ばれる独特の台湾語アクセント（漳州系が色濃い）で有名。語彙や母音に古風な響きが残る",
      summary:
        "太平洋と雪山山脈に抱かれた緑豊かな蘭陽平野の街。街中に無料の足湯がある礁溪（Ta-khe）温泉、台湾伝統芸能の「国立伝統芸術中心」、地元グルメが集まる羅東夜市など、温泉文化とゆったりした時間が楽しめる。",
      spots: [
        "礁溪温泉（無色透明の美肌温泉と足湯めぐり）",
        "国立伝統芸術中心（歌仔戲＝台湾語オペラや伝統工芸）",
        "蘭陽博物館（地形を映した建築美）＆亀山島クルーズ",
        "羅東夜市（宜蘭グルメの聖地）"
      ],
      gourmet: [
        "三星蔥油餅（甘い名産「三星ネギ」たっぷりの揚げ焼きパイ）",
        "糕渣（Ko-tsa＝外カリ中トロの鶏スープ揚げ）",
        "鴨賞（Ah-siúnn＝サトウキビで燻した宜蘭名物の鴨肉）"
      ],
      seasonTip: "台湾語伝統演劇「歌仔戲（Kua-á-hì）」の発祥地は宜蘭。伝統芸術中心の生上演は必見"
    },
    {
      id: "hsinchu",
      region: "north",
      regionLabel: "北部",
      nameJp: "新竹",
      hanzi: "新竹",
      tailo: "Sin-tik",
      kana: "シン・ティッ",
      x: 174,
      y: 108,
      labelDx: -46,
      labelDy: -6,
      tagline: "世界の半導体を牽引する「台湾のシリコンバレー」と古き城下町",
      access: "台北駅から高鐵（台湾新幹線）で約32分／台鐵特急で約65分",
      languageNote: "新竹市内では台湾語と華語が話される。県内の北埔・竹東・内湾は「客家語（Hak-kâ-fa）」文化の中心地でもある",
      summary:
        "強い季節風から「風城（風の街）」と呼ばれ、その風を活かした乾燥ビーフン作りが名産になった。世界最先端の半導体産業が集積する「新竹科学園区」がある一方、都城隍廟の周囲には百年続く老舗屋台がひしめく。",
      spots: [
        "新竹都城隍廟（廟の中と周囲に名店が密集するグルメ迷宮）",
        "新竹駅（1913年建造・日本統治時代の優雅なバロック駅舎）",
        "北埔老街（客家擂茶と東方美人茶の本場）",
        "新竹科学園区（台湾ハイテク産業の心臓部）"
      ],
      gourmet: [
        "新竹炒米粉（Tshá bí-hún＝コシのある極細焼きビーフン）",
        "貢丸湯（Kòng-uân-thng＝弾力抜群の豚肉つみれスープ）",
        "潤餅（Jūn-piánn＝野菜とピーナッツ粉の台湾春巻き）"
      ],
      seasonTip: "秋〜冬は「九降風」と呼ばれる乾いた風が吹き、柿干し（柿餅）の季節として写真家にも人気"
    },
    {
      id: "taichung",
      region: "central",
      regionLabel: "中部",
      nameJp: "台中",
      hanzi: "臺中",
      tailo: "Tâi-tiong",
      kana: "タイ・ティオン",
      x: 152,
      y: 186,
      labelDx: -46,
      labelDy: 4,
      tagline: "穏やかな晴天率とリノベ建築・カフェ・タピオカ発祥の街",
      access: "台北駅から高鐵（台湾新幹線）で約47〜60分",
      languageNote: "中部の大都市で台湾語の使用率が上がる。大甲・鹿港（隣接の彰化）など周辺にも台湾語文化が根付く",
      summary:
        "中央山脈に守られ年間を通じて晴れが多く温暖な「住みたい街No.1」。日本統治時代の眼科医院をスイーツ宮殿に再生した「宮原眼科」、建築家・伊東豊雄設計の「台中国家歌劇院」、ウユニ塩湖のような鏡面夕景の「高美湿地」、最大級の「逢甲夜市」が揃う。",
      spots: [
        "宮原眼科（赤煉瓦と木造書架が美しいスイーツ＆パイナップルケーキの名所）",
        "台中国家歌劇院（伊東豊雄設計の曲線美あふれるオペラハウス）",
        "高美湿地（夕日に染まる干潟と風車の絶景）",
        "審計新村（公務員宿舎リノベの雑貨・カフェ村）＆逢甲夜市"
      ],
      gourmet: [
        "珍珠奶茶（春水堂本店で味わう元祖タピオカミルクティー）",
        "太陽餅（Thài-iông-piánn＝サクサク幾重にも重なる台中銘菓）",
        "大麵羹（Tāi-mī-kinn＝台中ならではの太麺とろみそば）"
      ],
      seasonTip: "高美湿地の夕景は満潮・干潮の時刻で木道の開放時間が変わる。事前に潮見表を確認して夕方に向かうのがベスト"
    },
    {
      id: "hualien",
      region: "east",
      regionLabel: "東部",
      nameJp: "花蓮",
      hanzi: "花蓮",
      tailo: "Hua-liân",
      kana: "フア・リェン",
      x: 232,
      y: 208,
      labelDx: 14,
      labelDy: 4,
      tagline: "太平洋の碧と中央山脈の断崖、原住民族の文化が響く東部の玄関口",
      access: "台北駅から台鐵特急（太魯閣号・普悠瑪号・EMU3000）で約2時間10分",
      languageNote: "台湾華語・台湾語に加え、アミ族・タロコ族など原住民族の言葉や文化に日常的に出会える多文化エリア",
      summary:
        "目の前に太平洋、背後に3,000m級の山々が迫るダイナミックな自然の都。大理石の絶壁が連なる太魯閣（タロコ）国家公園の玄関口で、玉砂利の海岸「七星潭」、広大な「東大門夜市」、海辺のカフェ文化が旅人を癒やす。",
      spots: [
        "七星潭（太平洋の深い蒼と波音に包まれる弧状の海岸）",
        "太魯閣国家公園エリア（※訪問時は最新の開園・交通状況を確認）",
        "花蓮文創園区（旧酒造工場の落ち着いたクラフト空間）",
        "東大門夜市（原住民料理通りも併設された台湾東部最大の夜市）"
      ],
      gourmet: [
        "扁食（Pián-si̍t＝皮がつるりと薄い花蓮名物ワンタンスープ）",
        "花蓮麻糬（Muâ-tsî＝もちもちの手作りピーナッツ＆ごま餅）",
        "炸彈蔥油餅（半熟卵がとろけ出す揚げネギパイ）"
      ],
      seasonTip: "太魯閣エリアは自然災害後に段階的な復旧・通行規制が行われることがある。出発前に国家公園公式サイトで最新状況を確認する"
    },
    {
      id: "chiayi",
      region: "central",
      regionLabel: "中南部",
      nameJp: "嘉義・阿里山",
      hanzi: "嘉義・阿里山",
      tailo: "Ka-gī / A-lí-san",
      kana: "カーギー / アーリーサン",
      x: 146,
      y: 286,
      labelDx: 14,
      labelDy: 2,
      tagline: "阿里山森林鉄道と高山茶、檜の街並みと絶品「鶏肉飯」の古都",
      access: "台北駅から高鐵（台湾新幹線）で約1時間25分（嘉義駅からBRTで市街へ約25分）",
      languageNote: "街の食堂でも市場でも、聞き取りやすい中南部の台湾語が日常語として自然に話されている",
      summary:
        "北回帰線が通る温暖な街で、名峰・阿里山（A-lí-san）への登山鉄道の出発点。日本統治時代に林業で栄えたため「檜意森活村」など木造建築が残り、映画『KANO』の舞台として日本とも縁が深い。食の満足度は台南に匹敵する隠れた美食都市。",
      spots: [
        "阿里山森林鉄道＆阿里山国家森林遊楽区（御来光・雲海・神木）",
        "檜意森活村（29棟の日本式檜建築を再生した文化村）",
        "台湾花磚博物館（色鮮やかな台湾マジョリカタイルの宝石箱）",
        "文化路夜市（地元民に愛される美食ストリート）"
      ],
      gourmet: [
        "火雞肉飯（Hué-ke-bah-pn̄g＝七面鳥の旨味と葱油が香る嘉義の魂）",
        "林聰明沙鍋魚頭（濃厚で旨味たっぷりの名物土鍋スープ）",
        "豆漿豆花（シロップの代わりに豆乳をかける嘉義流の豆花）"
      ],
      seasonTip: "阿里山は標高2,200m超で夏でも朝晩は涼しく、冬は防寒着が必須。高山茶の茶畑めぐりも楽しめる"
    },
    {
      id: "tainan",
      region: "south",
      regionLabel: "南部",
      nameJp: "台南",
      hanzi: "臺南",
      tailo: "Tâi-lâm",
      kana: "タイ・ラム",
      x: 118,
      y: 348,
      labelDx: -46,
      labelDy: 4,
      tagline: "台湾最古の古都・美食の聖地・台湾語がいちばん色濃く響く街",
      access: "台北駅から高鐵（台湾新幹線）で約1時間45分（高鐵台南駅から台鐵沙崙線で市街へ約23分）",
      languageNote: "台湾語の本場。店でも路地でも世代を問わず「通行腔（標準的な台湾語）」が響き、覚えた台湾語を試すのに最適",
      summary:
        "17世紀から200年以上台湾の首都だった「台湾の京都」。オランダ時代の安平古堡、清代の赤崁樓、日本統治時代のレトロ百貨店「林百貨」、路地裏の古民家カフェが連なる。料理はほんのり甘めの味付けが特徴で、早朝から夜中まで絶品グルメが尽きない。",
      spots: [
        "安平古堡・安平樹屋（ガジュマルが建物を抱く幻想空間）",
        "赤崁樓・孔子廟（台湾最古の学問所と歴史遺産群）",
        "林百貨（1932年創業・屋上神社が残るレトロ百貨店）",
        "神農街（ランタンが揺れる清代からの運河沿い老街）＆花園夜市"
      ],
      gourmet: [
        "牛肉湯（Gû-bah-thng＝朝挽き生牛肉に熱々スープを注ぐ朝食）",
        "擔仔麵（Tànn-á-mī＝海老出汁と肉そぼろの台南発祥小椀麺）",
        "蝦仁飯（Hê-jîn-pn̄g）・棺材板・サバヒー（虱目魚 sat-ba̍k-hî）"
      ],
      seasonTip: "台南の有名夜市は曜日開催（例：花園夜市は木・土・日）。旅行日程に合わせて夜市カレンダーを確認する"
    },
    {
      id: "kaohsiung",
      region: "south",
      regionLabel: "南部",
      nameJp: "高雄",
      hanzi: "高雄",
      tailo: "Ko-hiông",
      kana: "コー・ヒョン",
      x: 136,
      y: 408,
      labelDx: 14,
      labelDy: 6,
      tagline: "南国の太陽とアートが弾ける台湾最大の港湾都市（旧名：打狗 Tá-káu）",
      access: "台北駅から高鐵（台湾新幹線）で最速約1時間34分（左営駅）／高雄国際空港からMRTで市内へ約15分",
      languageNote: "台南と並ぶ台湾語文化圏。港町らしい気さくな台湾語が飛び交い、「多謝」「好食」の一言がよく響く",
      summary:
        "旧地名「打狗（Tá-káu＝原住民マカタオ族の言葉で竹林の意）」に由来し、1920年に音の似た漢字「高雄（たかお）」が当てられた。港の倉庫群を再生した「駁二芸術特区」、環状LRT（路面電車）、世界屈指の美しさを誇る美麗島駅のステンドグラスなど、開放的な南国アート都市として進化している。",
      spots: [
        "駁二芸術特区＆大港橋（海辺の巨大アート倉庫と回転橋）",
        "蓮池潭・龍虎塔（龍の口から入り虎の口から出て厄払い）",
        "MRT美麗島駅「光之穹頂」（圧巻のステンドグラスアート）",
        "旗津半島（フェリーで5分。海鮮通りと夕日の黒砂ビーチ）"
      ],
      gourmet: [
        "鴨肉飯（Ah-bah-pn̄g＝香り高い鴨肉ご飯）",
        "旗津の新鮮海鮮＆炭火焼き黑輪（Oo-lián）",
        "海之冰（みんなで食べる巨大マンゴーかき氷）＆丹丹漢堡（南部限定バーガー店）"
      ],
      seasonTip: "冬（12〜2月）でも日中は22〜25℃前後と暖かく、日本の冬を逃れる避寒地に最適"
    }
  ];

  // 20 Interactive Quiz Questions
  const QUIZ_QUESTIONS = [
    {
      id: "q01",
      cat: "語学",
      q: "台湾語で「ありがとう」を意味する最も定番のフレーズはどれ？",
      options: ["多謝 (To-siā)", "歹勢 (Pháinn-sè)", "再會 (Tsài-huē)", "無要緊 (Bô-iàu-kín)"],
      answer: 0,
      explain: "「多謝（To-siā / トーシャー）」または「感謝（Kám-siā / カムシャー）」が台湾語の「ありがとう」"
    },
    {
      id: "q02",
      cat: "語学",
      q: "台湾で「こんにちは・元気？」の代わりに交わされる、直訳すると「ごはん食べた？」の挨拶は？",
      options: ["好食無？ (Hó-tsia̍h--bô?)", "食飽未？ (Tsia̍h-pá--bē?)", "外濟錢？ (Guā-tsē tsînn?)", "敖早 (Gâu-tsá)"],
      answer: 1,
      explain: "「食飽未？（Tsia̍h-pá--bē?）」は相手の健康や暮らしを気遣う、台湾で最も温かい日常挨拶"
    },
    {
      id: "q03",
      cat: "語学",
      q: "台湾華語の会話の中にも自然に混ぜて使われる、台湾語の「すみません・恐縮です」は？",
      options: ["古錐 (Kóo-tsui)", "順風 (Sūn-hong)", "歹勢 (Pháinn-sè)", "加油 (Ka-iû)"],
      answer: 2,
      explain: "「歹勢（Pháinn-sè / パインセー）」は謝罪・声かけ・謙遜すべてに使える万能フレーズ"
    },
    {
      id: "q04",
      cat: "声調・発音",
      q: "現代の主流台湾語（通行腔）で実際に使い分けられている声調の数はいくつ？",
      options: ["4つ（台湾華語と同じ）", "5つ", "7つ（伝統8声のうち第6声が第2声と合流）", "10個"],
      answer: 2,
      explain: "台湾語は伝統的に「8声」だが、現代主流では第6声が第2声に合流しているため実質7声調（1,2,3,4,5,7,8声）"
    },
    {
      id: "q05",
      cat: "声調・発音",
      q: "台湾語の「変調（Piàn-tiāu）」の基本ルールとして正しいものはどれ？",
      options: [
        "フレーズの最後の音節だけが変調し、それ以外は変わらない",
        "フレーズの最後の音節は本調を保ち、それより前の音節が変調する",
        "すべての音節が必ず第1声になる",
        "語頭の音節だけは決して変調しない"
      ],
      answer: 1,
      explain: "台湾語の変調は、最後だけ元の声調（本調）を保ち、それより前の音節が変調サイクルに従ってシフトするのが大原則（軽声の前を除く）"
    },
    {
      id: "q06",
      cat: "声調・発音",
      q: "臺羅表記の「tsînn（錢＝お金）」のように語尾に付く「-nn」は何を表す？",
      options: ["入声（息を止める音）", "鼻母音（鼻に抜ける母音）", "有気音（強い息）", "軽声"],
      answer: 1,
      explain: "「-nn」は鼻母音の記号。母音を鼻腔にも響かせる"
    },
    {
      id: "q07",
      cat: "声調・発音",
      q: "「食飯（tsia̍h-pn̄g＝ごはんを食べる）」の「食（第8声・-h終わり）」が変調するとどうなる？",
      options: [
        "-h が脱落して第3声（低降）になる",
        "-h を残したまま第1声になる",
        "第5声（上昇）になる",
        "変調しない"
      ],
      answer: 0,
      explain: "語尾が -h の入声は変調すると -h が消えて長い声調になる（第8声-h → 第3声、第4声-h → 第2声）"
    },
    {
      id: "q08",
      cat: "日本語由来語",
      q: "台湾語の「oo-lián（黑輪）」の元になった日本語はどれ？",
      options: ["オレンジ", "おでん", "おうどん", "おにぎり"],
      answer: 1,
      explain: "「黑輪（oo-lián）」は日本語の「おでん」由来。台湾のコンビニや屋台で親しまれている"
    },
    {
      id: "q09",
      cat: "日本語由来語",
      q: "日本語の「あっさり」に由来する台湾語「a-sá-lih」を人に使うと、どんな意味になる？",
      options: ["冷たい性格", "気前がいい・潔くて気持ちがいい", "優柔不断", "無口でおとなしい"],
      answer: 1,
      explain: "「a-sá-lih」は「細かいことを気にしない、太っ腹で潔い」という台湾流の最高の褒め言葉"
    },
    {
      id: "q10",
      cat: "日本語由来語",
      q: "台湾語で「oo-tóo-bái」は何を指す言葉？",
      options: ["自動販売機", "オートバイ（原付・スクーター）", "エレベーター", "自動車教習所"],
      answer: 1,
      explain: "日本語の「オートバイ」がそのまま台湾語に定着した。バイクの多い台湾の日常語"
    },
    {
      id: "q11",
      cat: "語学",
      q: "夜市でパクチーを抜いてほしいとき、「莫囥芳菜」の「芳菜／芫荽」は台湾語でどう言う？",
      options: ["iân-sui（芫荽）", "gû-bah（牛肉）", "tāu-hue（豆花）", "bí-hún（米粉）"],
      answer: 0,
      explain: "「莫囥芫荽（Mài khǹg iân-sui）」で「パクチーを入れないで」の意味"
    },
    {
      id: "q12",
      cat: "語学",
      q: "台湾語の「真古錐（Tsin kóo-tsui）」の意味はどれ？",
      options: ["すごく辛い", "すごく高い", "すごくかわいい", "すごく遠い"],
      answer: 2,
      explain: "「古錐（kóo-tsui / コーツイ）」は「かわいい・愛らしい」の意味の定番の褒め言葉"
    },
    {
      id: "q13",
      cat: "台湾文化",
      q: "台北や高雄のMRT（地下鉄）の改札内・車内における飲食ルールとして正しいものは？",
      options: [
        "水やガムなら問題ない",
        "ペットボトルの飲み物だけ許可されている",
        "水・ガム・飴も含め飲食は一切厳禁（罰金対象）",
        "土日祝のみ飲食禁止"
      ],
      answer: 2,
      explain: "台湾のMRTでは改札内の黄色い線から先、水やガムも含めて飲食が全面禁止（罰金対象）"
    },
    {
      id: "q14",
      cat: "台湾文化",
      q: "台湾の街角で夕方になると流れてくる、ゴミ収集車の到着を知らせる有名な曲は？",
      options: [
        "『蛍の光』",
        "『乙女の祈り』や『エリーゼのために』",
        "『結婚行進曲』",
        "『威風堂々』"
      ],
      answer: 1,
      explain: "台湾のゴミ収集車は『乙女の祈り』や『エリーゼのために』を流しながら巡回し、住民が直接ゴミ袋を投げ入れる"
    },
    {
      id: "q15",
      cat: "台湾文化",
      q: "台湾のドリンクスタンド（手搖飲）で「甘さ30%・氷少なめ」を注文したいときの組み合わせは？",
      options: ["全糖・去冰", "微糖・微冰", "半糖・正常冰", "無糖・熱的"],
      answer: 1,
      explain: "「微糖（甘さ30%）」と「微冰（氷少なめ）」は、お茶の香りと程よい甘さを両立する、日本人旅行者にも人気の組み合わせ"
    },
    {
      id: "q16",
      cat: "台湾文化",
      q: "台湾の中秋節（旧暦8月15日）に、月餅を食べるのと並んで定番となっているユニークな風習は？",
      options: [
        "家の前や公園でバーベキュー（烤肉）をする",
        "豆まきをする",
        "川に灯籠を流す",
        "年越しそばを食べる"
      ],
      answer: 0,
      explain: "1980年代の焼肉のタレCMブームをきっかけに定着し、今や中秋節の夜は台湾中がバーベキューの香りに包まれる"
    },
    {
      id: "q17",
      cat: "主要都市",
      q: "台湾最古の古都であり、「美食の聖地」「台湾語の本場」として名高い都市は？",
      options: ["新竹", "花蓮", "台南", "宜蘭"],
      answer: 2,
      explain: "台南（Tâi-lâm）は17世紀以来の古都で、牛肉湯や擔仔麵などの美食と台湾語文化が今も息づく"
    },
    {
      id: "q18",
      cat: "主要都市",
      q: "「風の街」と呼ばれ、焼きビーフンが名産でありながら世界の半導体産業を牽引する「台湾のシリコンバレー」は？",
      options: ["新竹", "嘉義", "高雄", "新北"],
      answer: 0,
      explain: "新竹（Sin-tik）は新竹科学園区を擁するハイテク拠点で、名物の新竹ビーフンと都城隍廟グルメでも有名"
    },
    {
      id: "q19",
      cat: "主要都市",
      q: "旧地名「打狗（Tá-káu）」に由来し、駁二芸術特区や蓮池潭（龍虎塔）で知られる台湾最大の港湾都市は？",
      options: ["台中", "高雄", "台北", "台南"],
      answer: 1,
      explain: "高雄（Ko-hiông）の旧名「打狗（Tá-káu）」に、1920年に音の近い漢字「高雄（たかお）」が当てられた"
    },
    {
      id: "q20",
      cat: "主要都市",
      q: "阿里山森林鉄道の玄関口であり、七面鳥を使った絶品ご当地丼「火雞肉飯（鶏肉飯）」で有名な都市は？",
      options: ["宜蘭", "嘉義", "新竹", "花蓮"],
      answer: 1,
      explain: "嘉義（Ka-gī）は阿里山の玄関口で、檜意森活村や本場の火雞肉飯（Hué-ke-bah-pn̄g）で知られる"
    }
  ];

  // 60 Searchable Glossary Entries
  const GLOSSARY = [
    { term: "臺語（台湾語）", tailo: "Tâi-gí / Tâi-gú", cat: "言語", desc: "台湾で広く話される閩南語系の言語。7声調と変調が特徴で、中南部や市場・家庭で今も使われる" },
    { term: "臺灣華語（國語）", tailo: "Tâi-uân Huâ-gí", cat: "言語", desc: "台湾の公用語・共通語。教育やメディアで使われる中国語（北京語ベース・繁体字・4声調）" },
    { term: "臺羅（Tâi-lô）", tailo: "Tâi-uân Lô-má-jī", cat: "文字", desc: "台湾教育部が2006年に制定した標準の台湾語ローマ字表記法。辞書や教科書で広く使われる" },
    { term: "白話字（POJ）", tailo: "Pe̍h-ōe-jī", cat: "文字", desc: "19世紀に宣教師らが考案した伝統的な台湾語ローマ字表記。ch/chh や o͘ を使うのが特徴" },
    { term: "変調", tailo: "Piàn-tiāu", cat: "発音", desc: "フレーズ末尾以外の音節が一定のサイクル（5→7→3→2→1→7等）で声調を変える、台湾語最大の音韻規則" },
    { term: "入声", tailo: "Ji̍p-siann", cat: "発音", desc: "-p, -t, -k, -h で終わる短い詰まり音（第4声・第8声）。息を破裂させずに止める" },
    { term: "鼻母音（-nn）", tailo: "Phīnn-bó-im", cat: "発音", desc: "母音を鼻に抜いて響かせる音。臺羅では音節末に nn を付けて表す（例：tsînn 錢）" },
    { term: "軽声（--）", tailo: "Khin-siann", cat: "発音", desc: "低く弱く発音される音節。臺羅の「--」より前の音節は変調せず本調のまま読む" },
    { term: "文白異読", tailo: "Bûn-pe̍h ī-tho̍k", cat: "言語", desc: "同じ漢字に書き言葉読み（文読）と話し言葉読み（白読）の2通りの発音がある現象" },
    { term: "多謝", tailo: "To-siā", cat: "挨拶", desc: "ありがとう。台湾語で最もよく使われる感謝表現" },
    { term: "感謝", tailo: "Kám-siā", cat: "挨拶", desc: "ありがとう・感謝します。「足感謝（Tsiok kám-siā）」でとてもありがとう" },
    { term: "歹勢", tailo: "Pháinn-sè", cat: "挨拶", desc: "すみません・ごめんなさい・恐縮です。台湾全土で世代を問わず使われる万能語" },
    { term: "食飽未？", tailo: "Tsia̍h-pá--bē?", cat: "挨拶", desc: "ごはん食べた？＝こんにちは・お元気ですか？を表す台湾流の挨拶" },
    { term: "敖早", tailo: "Gâu-tsá", cat: "挨拶", desc: "おはようございます。直訳は「早起きがお上手ですね」" },
    { term: "無要緊", tailo: "Bô-iàu-kín", cat: "挨拶", desc: "大丈夫・気にしないで。謝られたときの優しい受け答え" },
    { term: "再會", tailo: "Tsài-huē", cat: "挨拶", desc: "さようなら・また会いましょう" },
    { term: "順風", tailo: "Sūn-hong", cat: "挨拶", desc: "道中お気をつけて・よい旅を（追い風を祈る言葉）" },
    { term: "好食", tailo: "Hó-tsia̍h", cat: "グルメ", desc: "おいしい。「真好食（Tsin hó-tsia̍h）」でとてもおいしい" },
    { term: "古錐", tailo: "Kóo-tsui", cat: "表現", desc: "かわいい・愛らしい。動物・子ども・雑貨などを褒めるときに頻出" },
    { term: "讚", tailo: "Tsàn", cat: "表現", desc: "いいね！最高！素晴らしい！" },
    { term: "加油", tailo: "Ka-iû", cat: "表現", desc: "がんばれ・ファイト（油を注ぐことが語源）" },
    { term: "頭家／頭家娘", tailo: "Thâu-ke / Thâu-ke-niû", cat: "表現", desc: "店の店主（大将）／おかみさん・女将" },
    { term: "箍", tailo: "khoo", cat: "表現", desc: "台湾ドル（元）の口語単位。例：五十箍（gōo-tsa̍p khoo＝50元）" },
    { term: "無／毋／袂", tailo: "bô / m̄ / bē", cat: "文法", desc: "台湾語の3大否定詞。存在・事実の否定、意志の否定、可能性の否定を担う" },
    { term: "知影", tailo: "Tsai-iánn", cat: "文法", desc: "知っている・わかる。否定は「毋知影（M̄ tsai-iánn）」" },
    { term: "會使", tailo: "Ē-sái", cat: "文法", desc: "〜してもよい・大丈夫。「會使無？（いいですか？）」で許可を求める" },
    { term: "淡薄仔", tailo: "Tām-po̍h-á", cat: "表現", desc: "少し・ちょっとだけ。例：「淡薄仔臺語（少しの台湾語）」" },
    { term: "pháng（パン）", tailo: "pháng", cat: "日本語由来", desc: "パン。日本語から台湾語に定着した定番の外来語" },
    { term: "便當", tailo: "piān-tong", cat: "日本語由来", desc: "お弁当。台鐵便當（駅弁）など台湾の食文化に欠かせない言葉" },
    { term: "oo-tóo-bái", tailo: "oo-tóo-bái", cat: "日本語由来", desc: "オートバイ・原付スクーター" },
    { term: "黑輪", tailo: "oo-lián", cat: "日本語由来", desc: "おでん・魚のすり身練り物。屋台やコンビニの定番" },
    { term: "khi-móo-tsih", tailo: "khi-móo-tsih", cat: "日本語由来", desc: "気持ち・気分。日常会話に混ざる日本語由来語" },
    { term: "a-sá-lih", tailo: "a-sá-lih", cat: "日本語由来", desc: "気前がいい・潔い。日本語「あっさり」から意味が変化した褒め言葉" },
    { term: "ùn-tsiàng", tailo: "ùn-tsiàng", cat: "日本語由来", desc: "タクシーやバスの運転手への親しみある呼びかけ（運ちゃん由来）" },
    { term: "夜市", tailo: "Iā-tshī", cat: "文化", desc: "毎晩各地で開かれる台湾名物のナイトマーケット。美食と遊びの社交場" },
    { term: "小吃", tailo: "Sió-tsia̍h", cat: "グルメ", desc: "台湾の軽食・屋台グルメの総称。安くて美味しい職人技の結晶" },
    { term: "魯肉飯", tailo: "Lóo-bah-pn̄g", cat: "グルメ", desc: "豚肉を醤油・五香粉・エシャロット等で甘辛く煮込んでご飯にかけた台湾の国民食" },
    { term: "蚵仔煎", tailo: "Ô-á-tsian", cat: "グルメ", desc: "小粒の牡蠣と青菜・卵・さつまいも粉を焼き、甘辛いタレをかけた夜市名物" },
    { term: "臭豆腐", tailo: "Tshàu-tāu-hū", cat: "グルメ", desc: "発酵液に漬けた豆腐を揚げた（または煮込んだ）名物。外カリ中フワ＋台湾泡菜が絶品" },
    { term: "豆花", tailo: "Tāu-hue", cat: "グルメ", desc: "なめらかな豆腐プリンにピーナッツやタピオカ、黒糖シロップをかけた伝統スイーツ" },
    { term: "牛肉湯", tailo: "Gû-bah-thng", cat: "グルメ", desc: "台南名物。朝挽きの新鮮な薄切り生牛肉に熱々の牛骨スープを注いで食べる" },
    { term: "火雞肉飯", tailo: "Hué-ke-bah-pn̄g", cat: "グルメ", desc: "嘉義名物。ジューシーな七面鳥のほぐし身に香ばしいエシャロット油とタレをかけた丼" },
    { term: "珍珠奶茶", tailo: "Tin-tsu gû-ling-tê", cat: "グルメ", desc: "台湾発祥のタピオカミルクティー。手搖飲（ドリンクスタンド）の代表格" },
    { term: "愛玉", tailo: "Ò-giô", cat: "グルメ", desc: "台湾固有の植物の種を水の中で揉んで固める天然ゼリー。レモンシロップと相性抜群" },
    { term: "高山烏龍茶", tailo: "Ko-san Oo-liông-tê", cat: "文化", desc: "阿里山や梨山など標高1,000m超で育つ香り高い烏龍茶。透明感のある黄金色の水色が特徴" },
    { term: "東方美人茶", tailo: "Tang-hong Bí-jîn-tê", cat: "文化", desc: "新竹・苗栗名産。ウンカが茶葉を噛むことで生まれる蜜のような香りの銘茶" },
    { term: "手搖飲", tailo: "Tshiú-iô-ím", cat: "文化", desc: "シェイカーで振る街角のドリンクスタンド。甘さ（甜度）と氷（冰塊）を指定できる" },
    { term: "人情味", tailo: "Jîn-tsîng-bī", cat: "文化", desc: "困っている旅人に自然と手を差し伸べる、台湾ならではの温かく親身な気質" },
    { term: "媽祖", tailo: "Má-tsóo", cat: "文化", desc: "航海と人々を守る、台湾で最も厚く信仰される女神。春の巡行は台湾最大の宗教祭典" },
    { term: "月下老人", tailo: "Gue̍h-hā Lāu-jîn", cat: "文化", desc: "赤い糸で良縁を結ぶ縁結びの神様。台北の霞海城隍廟や龍山寺が特に有名" },
    { term: "擲筊（ポエ占い）", tailo: "Poa̍h-pue", cat: "文化", desc: "三日月形の木片2つを床に落とし、表裏の組み合わせで神様のお告げを聞く伝統占い" },
    { term: "天燈", tailo: "Thian-ting", cat: "文化", desc: "願い事を書いて夜空へ放つ紙製ランタン。新北市の平溪・十分が聖地" },
    { term: "統一發票", tailo: "Thóng-it Huat-phiò", cat: "文化", desc: "台湾の宝くじ付きレシート。2ヶ月ごとに抽選があり、旅行者も当選できる" },
    { term: "騎樓", tailo: "Kî-lâu / Tîng-á-kha", cat: "文化", desc: "建物の1階部分を奥へ引っ込めて造った歩道アーケード。強い日差しやスコールから歩行者を守る" },
    { term: "花磚（マジョリカタイル）", tailo: "Hue-tsng", cat: "文化", desc: "20世紀初頭に台湾の邸宅を飾った色彩豊かな装飾タイル。嘉義に専門博物館がある" },
    { term: "歌仔戲", tailo: "Kua-á-hì", cat: "文化", desc: "宜蘭を発祥とする台湾独自の伝統台湾語オペラ。華やかな衣装と歌で物語を紡ぐ" },
    { term: "高鐵（台湾新幹線）", tailo: "Ko-thih", cat: "都市・交通", desc: "台北（南港）〜高雄（左営）の西海岸を最高時速300km・最速約94分で結ぶ高速鉄道" },
    { term: "悠遊卡（EasyCard）", tailo: "Iû-iû-khah", cat: "都市・交通", desc: "MRT・バス・台鐵・コンビニ決済まで1枚でこなす台湾旅行の必須ICカード" },
    { term: "打狗", tailo: "Tá-káu", cat: "都市・交通", desc: "高雄（Ko-hiông）の旧地名。原住民マカタオ族の言葉「竹林」に由来する" },
    { term: "老街", tailo: "Lāu-ke", cat: "都市・交通", desc: "清代や日本統治時代からの歴史的町並みが残る商店街。迪化街・九份・淡水・神農街など各地に点在" }
  ];

  return {
    STAGES,
    CHAPTERS,
    TONES,
    SANDHI_WORDS,
    COMPARE_PHRASES,
    PHRASE_CATEGORIES,
    PHRASES,
    CULTURE_PILLARS,
    DRINK_OPTIONS,
    CITIES,
    QUIZ_QUESTIONS,
    GLOSSARY
  };
})();
