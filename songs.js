"use strict";

// 标准 Richter 排列；A 调对应吹音 A3 C#4 E4 A4 C#5 E5 A5 C#6 E6 A6，
// 吸音 B3 E4 G#4 B4 D5 F#5 G#5 B5 D6 F#6。
// 此处数字始终表示孔位，不是简谱音级。节拍以四分音符 = 1 拍。
// 送别音级与孔位：低音7=-3，1=4，2=-4，3=5，4=-5，5=6，6=-6，7=-7，高音1=7。
window.HARMONICA_SONGS = [
  {
    id: "farewell",
    title: "送别",
    credit: "J. P. Ordway 曲 · 入门主旋律",
    description: "熟悉的旋律，慢慢吹。先试着吹好第一句。",
    tags: ["A 调口琴", "无需压音"],
    lyricsUnderNotes: true,
    phrases: [
      {
        // 简谱原谱：5 3̇5 i— | 6 i 5— | 5 1̇2̇3 2̇1 | 2———
        // 入门简化：第三小节高音 1̇2̇ 降为中音 1 2，避免 4↔7 大跳。
        // 简化后：5 35 i— | 6 i 5— | 5 123 21 | 2———
        // 长(5) 亭(35) 外(i—) | 古(6) 道(i) 边(5—) | 芳(5) 草(12) 碧(3) 连(2) 天(1) | (2拖音)
        label: "长亭外，古道边，芳草碧连天。",
        lyrics: [
          { char: "长", notes: [0] },
          { char: "亭", notes: [1, 2] },
          { char: "外", notes: [3] },
          { char: "，", notes: [] },
          { char: "古", notes: [4] },
          { char: "道", notes: [5] },
          { char: "边", notes: [6] },
          { char: "，", notes: [] },
          { char: "芳", notes: [7] },
          { char: "草", notes: [8, 9] },
          { char: "碧", notes: [10] },
          { char: "连", notes: [11] },
          { char: "天", notes: [12, 13] },
          { char: "。", notes: [] },
        ],
        bars: [
          [[6, 1], [5, 0.5], [6, 0.5], [7, 2]],
          [[-6, 1], [7, 1], [6, 2]],
          [[6, 1], [4, 0.5], [-4, 0.5], [5, 1], [-4, 0.5], [4, 0.5]],
          [[-4, 4]],
        ],
      },
      {
        // 简谱：5 3̇5 i̇7 | 6 i 5— | 5 2̇3 4̇7 | 1———
        // 晚(5) 风(3̇5) 拂(i̇) 柳(7) | 笛(6) 声(i) 残(5—) | 夕(5) 阳(2̇3) 山(4̇) 外(7) | 山(1—)
        label: "晚风拂柳笛声残，夕阳山外山。",
        lyrics: [
          { char: "晚", notes: [0] },
          { char: "风", notes: [1, 2] },
          { char: "拂", notes: [3] },
          { char: "柳", notes: [4] },
          { char: "笛", notes: [5] },
          { char: "声", notes: [6] },
          { char: "残", notes: [7] },
          { char: "，", notes: [] },
          { char: "夕", notes: [8] },
          { char: "阳", notes: [9, 10] },
          { char: "山", notes: [11] },
          { char: "外", notes: [12] },
          { char: "山", notes: [13] },
          { char: "。", notes: [] },
        ],
        bars: [
          [[6, 1], [5, 0.5], [6, 0.5], [7, 1.5], [-7, 0.5]],
          [[-6, 1], [7, 1], [6, 2]],
          [[6, 1], [-4, 0.5], [5, 0.5], [-5, 1.5], [-3, 0.5]],
          [[4, 4]],
        ],
      },
      {
        // 简谱：6 i i— | 7 6̇7 i— | 6̇7 i 6̇ 6̇ 5̇ 3̇ 1 | 2———
        // 天(6) 之(i) 涯(i—) | 地(7) 之(6̇7) 角(i—) | 知(6̇7) 交(i) 半(6̇) 零(6̇5̇3̇) 落(1) | (2拖音)
        label: "天之涯，地之角，知交半零落。",
        lyrics: [
          { char: "天", notes: [0] },
          { char: "之", notes: [1] },
          { char: "涯", notes: [2] },
          { char: "，", notes: [] },
          { char: "地", notes: [3] },
          { char: "之", notes: [4, 5] },
          { char: "角", notes: [6] },
          { char: "，", notes: [] },
          { char: "知", notes: [7, 8] },
          { char: "交", notes: [9] },
          { char: "半", notes: [10] },
          { char: "零", notes: [11, 12, 13] },
          { char: "落", notes: [14, 15] },
          { char: "。", notes: [] },
        ],
        bars: [
          [[-6, 1], [7, 1], [7, 2]],
          [[-7, 1], [-6, 0.5], [-7, 0.5], [7, 2]],
          [[-6, 0.5], [-7, 0.5], [7, 0.5], [-6, 0.5], [-6, 0.5], [6, 0.5], [5, 0.5], [4, 0.5]],
          [[-4, 4]],
        ],
      },
      {
        // 简谱：5 3̇5 i̇7 | 6 i 5— | 5 2̇3 4̇7 | 1———
        // 一(5) 壶(3̇5) 浊(i̇) 酒(7) | 尽(6) 余(i) 欢(5—) | 今(5) 宵(2̇3) 别(4̇) 梦(7) | 寒(1—)
        label: "一壶浊酒尽余欢，今宵别梦寒。",
        lyrics: [
          { char: "一", notes: [0] },
          { char: "壶", notes: [1, 2] },
          { char: "浊", notes: [3] },
          { char: "酒", notes: [4] },
          { char: "尽", notes: [5] },
          { char: "余", notes: [6] },
          { char: "欢", notes: [7] },
          { char: "，", notes: [] },
          { char: "今", notes: [8] },
          { char: "宵", notes: [9, 10] },
          { char: "别", notes: [11] },
          { char: "梦", notes: [12] },
          { char: "寒", notes: [13] },
          { char: "。", notes: [] },
        ],
        bars: [
          [[6, 1], [5, 0.5], [6, 0.5], [7, 1.5], [-7, 0.5]],
          [[-6, 1], [7, 1], [6, 2]],
          [[6, 1], [-4, 0.5], [5, 0.5], [-5, 1.5], [-3, 0.5]],
          [[4, 4]],
        ],
      },
    ],
  },
  {
    id: "auld-lang-syne",
    title: "友谊地久天长",
    credit: "苏格兰民歌 · 彭斯词 · 邓映易译配",
    description: "教材原谱为 F 大调，这份 A 调口琴谱移至 D 大调。开头的「怎」在第二拍后半拍吹第 4 孔，「能」落在下一小节第一拍，换第 5 孔吸气。",
    tags: ["A 调口琴", "无需压音", "2/4 拍"],
    lyricsUnderNotes: true,
    // 实音 1=D5：低 5=4，低 6=-4，1=-5，2=6，3=-6，5=7，6=-8，高 1=-9。
    // 各句从半拍弱起开始，到下一次弱起之前结束。分行处的小节连续计拍。
    phrases: [
      {
        section: "主歌",
        label: "主歌 · 第一句",
        lyrics: [
          { char: "怎", notes: [0] }, { char: "能", notes: [1] },
          { char: "忘", notes: [2] }, { char: "记", notes: [3] },
          { char: "旧", notes: [4] }, { char: "日", notes: [5] },
          { char: "朋", notes: [6] }, { char: "友", notes: [7] }, { char: "，", notes: [] },
          { char: "心", notes: [8] }, { char: "中", notes: [9] },
          { char: "能", notes: [10] }, { char: "不", notes: [11] },
          { char: "怀", notes: [12] }, { char: "想", notes: [13] }, { char: "？", notes: [] },
        ],
        bars: [
          [[4, 0.5]],
          [[-5, 0.75], [-5, 0.25], [-5, 0.5], [-6, 0.5]],
          [[6, 0.75], [-5, 0.25], [6, 0.5], [-6, 0.5]],
          [[-5, 0.75], [-5, 0.25], [-6, 0.5], [7, 0.5]],
          [[-8, 1.5]],
        ],
      },
      {
        label: "主歌 · 第二句",
        lyrics: [
          { char: "旧", notes: [0, 1] }, { char: "日", notes: [2] },
          { char: "朋", notes: [3] }, { char: "友", notes: [4] },
          { char: "岂", notes: [5] }, { char: "能", notes: [6] },
          { char: "相", notes: [7] }, { char: "忘", notes: [8] }, { char: "，", notes: [] },
          { char: "友", notes: [9] }, { char: "谊", notes: [10] },
          { char: "地", notes: [11] }, { char: "久", notes: [12] },
          { char: "天", notes: [13] }, { char: "长", notes: [14] }, { char: "。", notes: [] },
        ],
        bars: [
          [[-8, 0.25], [-8, 0.25, { tie: true }]],
          [[7, 0.75], [-6, 0.25], [-6, 0.5], [-5, 0.5]],
          [[6, 0.75], [-5, 0.25], [6, 0.5], [-6, 0.5]],
          [[-5, 0.75], [-4, 0.25], [-4, 0.5], [4, 0.5]],
          [[-5, 1.5]],
        ],
      },
      {
        section: "副歌",
        label: "副歌 · 第一句",
        lyrics: [
          { char: "友", notes: [0] }, { char: "谊", notes: [1, 2] },
          { char: "永", notes: [3, 4] }, { char: "存", notes: [5] }, { char: "，", notes: [] },
          { char: "朋", notes: [6] }, { char: "友", notes: [7] }, { char: "，", notes: [] },
          { char: "友", notes: [8] }, { char: "谊", notes: [9, 10] },
          { char: "永", notes: [11, 12] }, { char: "存", notes: [13] }, { char: "！", notes: [] },
        ],
        bars: [
          [[-8, 0.5]],
          [[7, 0.75], [-6, 0.25], [-6, 0.5], [-5, 0.5]],
          [[6, 0.75], [-5, 0.25], [6, 0.5], [-8, 0.5]],
          [[7, 0.75], [-6, 0.25], [-6, 0.5], [7, 0.5]],
          [[-8, 1.5]],
        ],
      },
      {
        label: "副歌 · 第二句",
        lyrics: [
          { char: "举", notes: [0] }, { char: "杯", notes: [1] },
          { char: "痛", notes: [2] }, { char: "饮", notes: [3] }, { char: "，", notes: [] },
          { char: "同", notes: [4] }, { char: "声", notes: [5] },
          { char: "歌", notes: [6] }, { char: "唱", notes: [7] },
          { char: "友", notes: [8] }, { char: "谊", notes: [9] },
          { char: "地", notes: [10] }, { char: "久", notes: [11] },
          { char: "天", notes: [12] }, { char: "长", notes: [13] }, { char: "。", notes: [] },
        ],
        bars: [
          [[-9, 0.5]],
          [[7, 0.75], [-6, 0.25], [-6, 0.5], [-5, 0.5]],
          [[6, 0.75], [-5, 0.25], [6, 0.5], [-6, 0.5]],
          [[-5, 0.75], [-4, 0.25], [-4, 0.5], [4, 0.5]],
          [[-5, 1.5]],
        ],
      },
    ],
  },
  {
    id: "huang-sha-zi-ma",
    title: "慌啥子嘛",
    credit: "困困羊 词曲 · 赵本山 演唱版",
    description: "从「慌」起吹。这个字先吹第 8 孔，再吸同一孔，两音各占 ¼ 拍。「嘛」落在下一小节第一拍，吸第 7 孔一整拍。",
    tags: ["A 调口琴", "无需压音", "2/4 拍"],
    lyricsUnderNotes: true,
    ...scoreWithLrcLibLyrics(makeHuangShaZiMaPhrases(), 40328181, 0x1506cedd),
  },
  {
    id: "if-love-had-providence",
    title: "假如爱有天意",
    credit: "李健 填词、演唱 · Yoo Young Seok 曲",
    description: "「当」用第 5 孔吹两拍，「天」在同一孔重新起音吹一拍。拍数下方是歌词，「—」表示这个字继续唱，标「续」时保持气息。点歌词可从那个字开始练。",
    tags: ["A 调口琴", "需要压音", "3/4 拍"],
    lyricsUnderNotes: true,
    phrases: makeIfLoveHadProvidencePhrases(),
  },
  {
    id: "shijiazhuang",
    title: "杀死那个石家庄人",
    credit: "万能青年旅店",
    description: "",
    tags: ["A 调口琴", "需要压音"],
    phrases: [],
  },
  {
    id: "where-we-met",
    title: "我们好像在哪见过",
    credit: "小柯 词曲 · 杨宗纬、叶蓓 演唱",
    description: "「我」在第四拍吹第 7 孔，「们」换第 8 孔吸气，各半拍。秋天一段从「好」开始转入高音区，点这个字就能跳到对应孔位。",
    tags: ["A 调口琴", "无需压音", "4/4 拍"],
    lyricsUnderNotes: true,
    ...scoreWithLrcLibLyrics(makeWhereWeMetPhrases(), 7897039, 0x73375365, (text) =>
      // 跳过两行片头信息。依简谱合并儿化音，并校正末段倒置的两个字。
      text.split(/\r?\n/).slice(2).join("\n").replaceAll("哪儿", "哪").replace("像就", "就像")
    ),
  },
];

// 唱词与谱面匹配后才写入缓存。失败的请求可从页面重试。
function makeCachedLyricsLoader(cacheKey, url, readText, applyLyrics) {
  async function readLyrics() {
    try {
      if (applyLyrics(localStorage.getItem(cacheKey))) return;
    } catch { /* 浏览器可能禁用了本地存储。 */ }
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error("歌词未载入");
    const text = await readText(response);
    if (!applyLyrics(text)) throw new Error("唱词与谱面不匹配");
    try { localStorage.setItem(cacheKey, text); } catch { /* 当前页面仍可使用已载入的唱词。 */ }
  }
  let request;
  return () => {
    if (!request) request = readLyrics().catch((error) => {
      request = null;
      throw error;
    });
    return request;
  };
}

function makeTimedLyricsLoader(cacheKey, url, applyLyrics) {
  return makeCachedLyricsLoader(cacheKey, url, async (response) => {
    const xml = new DOMParser().parseFromString(await response.text(), "application/xml");
    return Array.from(xml.querySelectorAll("p > span[begin]"), (word) => word.textContent.trim()).join("");
  }, applyLyrics);
}

function scoreWithLrcLibLyrics(phrases, recordId, textHash, arrange = (text) => text) {
  // 每个有声起音取一字。谱中已标记的续音和手工核对的同字转音都归到上一字。
  const groups = phrases.map(({ bars, lyricHolds = [] }) => {
    const syllables = [];
    bars.flat().forEach(([hole, , meta], index) => {
      if (!hole) return;
      if (meta?.tie || lyricHolds.includes(index)) syllables.at(-1).push(index);
      else syllables.push([index]);
    });
    return syllables;
  });
  const syllableCount = groups.reduce((sum, phrase) => sum + phrase.length, 0);

  async function readText(response) {
    const { plainLyrics } = await response.json();
    // 两份唱词使用繁体。按本谱本的简体字形显示，保留原有分句。
    const variants = [
      "愛爱 憊惫 別别 觸触 燈灯 動动 風风 負负 個个 給给 還还 話话 會会 間间 節节 靜静",
      "開开 來来 離离 瞭了 靈灵 輪轮 滿满 麼么 們们 夢梦 鳴鸣 濘泞 飄飘 親亲 輕轻 請请",
      "讓让 認认 榮荣 聲声 時时 數数 樹树 誰谁 順顺 說说 歲岁 聽听 萬万 為为 穩稳 細细",
      "鮮鲜 謝谢 壓压 陽阳 陰阴 應应 於于 與与 遠远 願愿 雲云 運运 這这 著着 總总",
    ].join(" ");
    const simplified = new Map(variants.split(" ").map((pair) => [...pair]));
    return Array.from(arrange(plainLyrics), (char) => simplified.get(char) || char)
      .join("").replace(/[^\p{Script=Han}]+/gu, " ").trim();
  }

  function applyLyrics(text) {
    if (!text || text.replaceAll(" ", "").length !== syllableCount) return false;
    // 固定已核对文本的 FNV-1a 校验值。同样长的其他版本也可能从某一拍开始错位。
    let hash = 0x811c9dc5;
    for (const char of text) hash = Math.imul(hash ^ char.charCodeAt(0), 0x01000193);
    if ((hash >>> 0) !== textHash) return false;

    let cursor = 0;
    phrases.forEach((phrase, phraseIndex) => {
      const lyrics = [];
      for (const notes of groups[phraseIndex]) {
        if (text[cursor] === " ") {
          if (lyrics.length) lyrics.push({ char: "　", notes: [] });
          cursor++;
        }
        lyrics.push({ char: text[cursor++], notes });
      }
      phrase.lyrics = lyrics;
    });
    return true;
  }

  const loadLyrics = makeCachedLyricsLoader(
    `ten-hole-songbook.lrclib.${recordId}.${textHash.toString(16)}`,
    `https://lrclib.net/api/get/${recordId}`, readText, applyLyrics,
  );
  return { phrases, loadLyrics };
}

function makeHuangShaZiMaPhrases() {
  // 歌海小虫记谱（1=B），移至 1=E5。低 3=-3，低 5=-4，低 6=5；
  // 1=6，2=-6，3=-7，5=-8，6=8。按唱句分行，跨行的小节连续计拍。
  const titleLyrics = [
    { char: "慌", notes: [0, 1] }, { char: "啥", notes: [2] }, { char: "子", notes: [3] },
    { char: "嘛", notes: [4] }, { char: "，", notes: [] },
    { char: "慢", notes: [5, 6] }, { char: "慢", notes: [7, 8] }, { char: "来", notes: [9] },
  ];
  // 副歌两次「慢慢来」的第二个「慢」分别回到 3 和 2。
  function chorusOpening(lastHoleOnMan) {
    return [
      [[8, 0.25], [-8, 0.25], [-7, 0.25], [-8, 0.25]],
      [[-7, 1], [-7, 0.25], [-6, 0.25], [6, 0.25], [lastHoleOnMan, 0.25]],
      [[-6, 1], [-6, 0.25], [-7, 0.25], [-6, 0.25], [6, 0.25]],
      [[5, 0.5], [6, 0.25], [-6, 0.25], [-7, 0.5], [-8, 0.25], [8, 0.25]],
      [[-7, 1]],
    ];
  }
  const chorusResponse = [
    [[-7, 0.25], [-6, 0.25], [6, 0.25], [8, 0.25]],
    [[8, 1], [8, 0.25], [-8, 0.25], [-7, 0.25], [-8, 0.25]],
  ];
  const firstEnding = [
    ...chorusResponse,
    [[-8, 1], [-6, 0.25], [-7, 0.25], [-6, 0.25], [6, 0.25]],
    [[5, 0.5], [6, 0.5], [6, 0.25], [-6, 0.25], [-7, 0.25], [-6, 0.25]],
  ];
  const secondEnding = [
    ...chorusResponse,
    [[-8, 1.5], [-6, 0.25], [-7, 0.25]],
    [[-6, 0.25], [-7, 0.25], [-6, 0.25], [6, 0.25], [5, 0.5], [-6, 0.25], [6, 0.25]],
  ];
  const verseOpening = [
    [[-6, 0.25], [-7, 0.25], [-8, 0.25], [-7, 0.25], [-6, 0.25], [6, 0.25], [5, 0.25], [-6, 0.25]],
    [[-6, 1], [-7, 0.5], [-6, 0.25], [6, 0.25]],
    [[5, 0.25], [6, 0.25], [-6, 0.25], [6, 0.25], [5, 0.25], [-4, 0.25], [-3, 0.25], [-4, 0.25]],
    [[-4, 0.5], [-3, 1.5]],
  ];
  const dottedBar = [[5, 0.75], [-4, 0.25], [5, 0.5], [6, 0.25], [5, 0.25]];
  const verseFirstEnding = [
    dottedBar,
    [[-4, 1], [-4, 0.5], [5, 0.25], [6, 0.25]],
    [[-7, 0.5], [-6, 0.25], [6, 0.25], [5, 0.5], [6, 0.25], [-6, 0.25]],
    [[-6, 1], [0, 1]],
  ];
  const verseSecondEnding = [
    dottedBar,
    [[-4, 0.75], [-4, 0.25], [5, 0.5], [-7, 0.5]],
    [[-6, 0.25], [-7, 0.25], [-6, 0.25], [6, 0.25], [5, 0.25], [-4, 0.25], [5, 0.25], [6, 0.25]],
    [[6, 1]],
  ];

  // 各句的转音位置从 0 起算，两遍主歌和同旋律的副歌共用。
  const chorusOpeningHolds = [1, 6, 8, 19];
  const firstEndingHolds = [1, 3, 6, 8, 17, 19];
  const verseOpeningHolds = [5, 7, 11, 17, 19, 21];
  const phrases = [
    { section: "开场副歌", label: "开场副歌 · 上句", bars: chorusOpening(-7), lyricHolds: chorusOpeningHolds, previewLyrics: titleLyrics },
    { label: "开场副歌 · 下句", bars: [...firstEnding, [[-6, 1], [0, 1]], [[0, 2]]], lyricHolds: firstEndingHolds },
  ];
  for (const pass of ["一", "二"]) {
    const verse = `主歌${pass}`;
    const chorus = `副歌${pass}`;
    // 第一遍留一拍换气再回主歌，第二遍收在最后一个唱音。
    const finalBar = pass === "一" ? [[6, 1], [0, 1]] : [[6, 1]];
    phrases.push(
      { section: verse, label: `${verse} · 第一句`, bars: verseOpening, lyricHolds: verseOpeningHolds },
      { label: `${verse} · 第二句`, bars: verseFirstEnding, lyricHolds: [4, 14] },
      { label: `${verse} · 第三句`, bars: verseOpening, lyricHolds: verseOpeningHolds },
      { label: `${verse} · 第四句`, bars: verseSecondEnding, lyricHolds: [4, 10, 12, 14, 16] },
      { section: chorus, label: `${chorus} · 第一句`, bars: chorusOpening(-7), lyricHolds: chorusOpeningHolds, previewLyrics: titleLyrics },
      { label: `${chorus} · 第二句`, bars: [...firstEnding, [[-6, 1]]], lyricHolds: firstEndingHolds },
      { label: `${chorus} · 第三句`, bars: chorusOpening(-6), lyricHolds: chorusOpeningHolds, previewLyrics: titleLyrics },
      { label: `${chorus} · 第四句`, bars: [...secondEnding, finalBar], lyricHolds: [1, 3, 6, 8, 18] },
    );
  }
  return phrases;
}

function makeIfLoveHadProvidencePhrases() {
  // 1=A4，低 5=3，低 6=-3 压 2，低 7=-3。副歌的升 5 用 -6 压 1。
  // 每行一个三拍小节。重复段共用相同的孔位，另写各次演唱有变化的小节。
  function verseOpening(thirdBar = [[4, 2], [-4, 1]]) {
    return [
      [[5, 2], [5, 1]],
      [[-4, 1.5], [4, 0.5], [-3, 1]],
      thirdBar,
      [[5, 2], [5, 0.5], [6, 0.5]],
      [[-6, 2], [-6, 1]],
      [[-7, 1.5], [-6, 0.5], [6, 0.5], [-4, 0.5]],
      [[5, 3]],
    ];
  }

  const lowCadence = [
    [[4, 2], [5, 1]],
    [[-4, 1.5], [-3, 0.5], [3, 1]],
    [[-3, 3, { bend: 2 }]],
  ];
  const verseEnding = [
    [[0, 2], [5, 0.5], [6, 0.5]],
    [[-6, 2], [-6, 1]],
    [[6, 2], [5, 0.5], [-4, 0.5]],
    [[5, 1.5], [-5, 0.5], [5, 0.5], [-4, 0.5]],
    [[4, 2], [-3, 0.5, { bend: 2 }], [-3, 0.5]],
    [[4, 2], [-4, 0.5], [5, 0.5]],
    ...lowCadence.slice(1),
  ];
  const chorusRise = [
    [[0, 1], [5, 1], [6, 1]],
    [[-6, 3]],
    [[-7, 3]],
  ];
  const chorusOpening = [
    ...chorusRise,
    [[-7, 2], [-8, 1]],
    [[7, 2], [-6, 0.5], [-6, 0.5]],
  ];
  const chorusAnswer = [
    [[-6, 2], [-6, 1]],
    [[6, 1.5], [-6, 0.5], [6, 0.5], [-4, 0.5]],
    [[-5, 1], [5, 2]],
  ];
  const chorusFirstLine = [...chorusOpening, ...chorusAnswer];

  // 空格分小节。每个字占一个音位，0 是休止，— 把本音归到上一字，标点不占拍。
  function alignLyrics(underlay) {
    const lyrics = [];
    let syllable;
    let noteIndex = 0;
    for (const char of underlay.replaceAll(" ", "")) {
      if ("，。？".includes(char)) {
        lyrics.push({ char, notes: [] });
        continue;
      }
      if (char === "—") {
        syllable.notes.push(noteIndex);
      } else if (char !== "0") {
        syllable = { char, notes: [noteIndex] };
        lyrics.push(syllable);
      }
      noteIndex++;
    }
    return lyrics;
  }

  const openingWords = "当天 边那颗 星出 现，你可 知我 又开始想 念。";
  const secondChorusWords = "0多少 恍 惚 的时 候，仿佛 看见 你在人海 川流。";

  return [
    {
      section: "主歌一", label: "主歌一 · 起句", bars: verseOpening(),
      lyrics: alignLyrics(openingWords),
    },
    {
      label: "主歌一 · 收句", bars: [...verseEnding, [[0, 3]]],
      lyrics: alignLyrics("0有多 少爱 恋只能 遥遥相— 望，就像 月光— 洒向海 面。 0"),
    },
    {
      section: "主歌二", label: "主歌二 · 起句", bars: verseOpening(),
      lyrics: alignLyrics("年少 的我们 曾以 为，相爱 的人 就能到永 远。"),
    },
    {
      label: "主歌二 · 收句", bars: verseEnding,
      lyrics: alignLyrics("0当我 们相 信情到 深处在一 起，听不 见风— 中的叹 息。"),
    },
    {
      section: "副歌一", label: "副歌一 · 上句", bars: chorusFirstLine,
      lyrics: alignLyrics("0谁知 道 爱 是什 么？短暂 的相 遇，却念念 不忘。"),
    },
    {
      label: "副歌一 · 下句",
      lyrics: alignLyrics("0用尽 一 生 的时 间， 竟学 不会遗 忘。 0"),
      bars: [
        ...chorusRise,
        [[-6, 2, { bend: 1 }], [-7, 1]],
        [[7, 3]],
        ...lowCadence,
        [[0, 3]],
      ],
    },
    {
      section: "主歌三", label: "主歌三 · 起句",
      bars: verseOpening([[4, 1.5], [4, 0.5], [-4, 1]]),
      lyrics: alignLyrics("如今 我们已 天各一 方，生活 得像 周围人一 样。"),
    },
    {
      label: "主歌三 · 收句", bars: verseEnding,
      lyrics: alignLyrics("0眼前 人给 我最信 任的依— 赖，但愿 你被— 温柔对 待。"),
    },
    {
      section: "副歌二", label: "副歌二 · 上句", bars: chorusFirstLine,
      lyrics: alignLyrics(secondChorusWords),
    },
    {
      label: "副歌二 · 下句",
      bars: [...chorusRise, [[-7, 2], [-8, 1]], [[7, 3]]],
      lyrics: alignLyrics("0隐约 中 你 已浮 现，"),
    },
    {
      label: "副歌二 · 收句降八度",
      lyrics: alignLyrics("一转 眼又不 见 — — —。"),
      bars: [
        ...lowCadence,
        [[-3, 3, { bend: 2, tie: true }]],
        [[-3, 3, { bend: 1 }]],
        [[-3, 3, { bend: 1, tie: true }]],
      ],
    },
    {
      section: "副歌再现", label: "副歌再现 · 第三拍进入",
      bars: [[[0, 2], [-6, 0.5], [-6, 0.5]], ...chorusAnswer],
      lyrics: alignLyrics("0短暂 的相 遇，却念念 不忘。"),
    },
    {
      label: "副歌再现 · 高音变奏",
      lyrics: alignLyrics(secondChorusWords),
      bars: [
        ...chorusOpening,
        [[-6, 2], [-6, 1]],
        [[-7, 1.5], [7, 0.5], [-7, 0.5], [6, 0.5]],
        [[-7, 1], [-6, 2]],
      ],
    },
    {
      label: "副歌再现 · 长音",
      // 开头的「流」是上一行末音的最后一拍，两处共用同一个歌词字。
      lyrics: alignLyrics("流隐约 中 你 已浮 现 — — —， 0"),
      bars: [
        [[-6, 1, { tie: true }], [5, 1], [6, 1]],
        [[-6, 3]],
        [[-7, 3]],
        [[-6, 2], [-7, 1]],
        [[7, 3]],
        [[7, 3, { tie: true }]],
        [[7, 3, { tie: true }]],
        [[7, 3, { tie: true }]],
        [[0, 3]],
      ],
    },
    {
      label: "副歌再现 · 收句",
      bars: [...lowCadence, [[-3, 2, { bend: 2, tie: true }], [0, 1]], [[0, 3]], [[0, 3]]],
      lyrics: alignLyrics("一转 眼又不 见 —。0 0 0"),
    },
    {
      section: "尾声", label: "尾声 · 回到主歌", bars: verseOpening(),
      lyrics: alignLyrics(openingWords),
    },
    {
      label: "尾声 · 收句", bars: verseEnding,
      lyrics: alignLyrics("0有多 少爱 恋今生 无处安— 放，冥冥 中什— 么已改 变。"),
    },
    {
      label: "尾声 · 最后一句",
      lyrics: alignLyrics("0月光 如春 风 — —拂 — 面 —。"),
      bars: [
        [[0, 2], [-3, 0.5, { bend: 2 }], [-3, 0.5]],
        [[4, 2], [5, 1]],
        [[-4, 3]],
        [[-4, 3, { tie: true }]],
        [[-4, 2, { tie: true }], [4, 1]],
        [[4, 3, { tie: true }]],
        [[-3, 3, { bend: 2 }]],
        [[-3, 3, { bend: 2, tie: true }]],
      ],
    },
  ];
}

function makeWhereWeMetPhrases() {
  // 孙世彦人声谱从降 B 移至 D（1=D5）。低 6=-4，中音 1=-5，2=6，3=-6，
  // 5=7，6=-8，7=8。高音 1=-9，2=9，3=-10，5=10。
  // 按唱句分行。弱起与上一行的末尾同属一个小节，换行处连续计拍。
  const titleLyrics = Array.from("我们好像在哪见过", (char, index) => ({ char, notes: [index] }));
  const pickup = [[7, 0.5], [-8, 0.5]];
  const lowQuestion = [
    pickup,
    [[-6, 0.5], [7, 0.5], [7, 0.5], [-6, 0.5], [-8, 0.5], [7, 1], [-8, 0.5]],
    [[8, 1.5], [7, 0.5], [-6, 1]],
  ];
  const lowAnswerStart = [
    [[6, 0.5], [-6, 0.5]],
    [[6, 0.5], [-5, 0.5], [6, 0.5], [-4, 0.5], [6, 0.5], [-5, 1], [-6, 0.5]],
  ];
  const springAnswer = [...lowAnswerStart, [[7, 1.5], [-6, 0.5], [6, 1.5]]];
  const winterAnswer = [...lowAnswerStart, [[7, 1.5], [6, 0.5], [-6, 1.5]]];
  const lowDuetStart = [
    [[-5, 0.5]],
    [[-4, 0.5], [-8, 1.5], [0, 1], [7, 0.5], [-8, 0.5]],
  ];
  const heldResponse = [[0, 0.5], [7, 0.5], [7, 0.25, { tie: true }], [-6, 0.75], [-6, 1, { tie: true }]];
  const shortResponse = [...heldResponse, [0, 0.5], [-5, 0.5]];
  const lowCadence = [[-8, 0.25], [7, 0.25], [7, 0.5], [7, 2, { tie: true }]];

  const highTitleBar = [[9, 0.5], [-10, 0.5], [-10, 0.5], [9, 0.5], [10, 0.5], [-10, 1], [-10, 0.5]];
  function highQuestion(lastBeats) {
    return [pickup, highTitleBar, [[10, 1.5], [-10, 0.5], [-10, lastBeats]]];
  }
  const highAnswerPickup = [[-8, 0.5], [-9, 0.5]];
  const highAnswerBar = [[9, 0.5], [-9, 0.5], [-8, 0.5], [-10, 0.5], [9, 0.5], [-9, 1], [-10, 0.5]];
  const highDuetPickup = [[-9, 0.5]];
  const highAlternatingBar = [[9, 0.5], [-9, 0.5], [9, 0.5], [-9, 0.5], [9, 0.5], [-9, 0.5], [-9, 0.5], [9, 0.5]];
  const highDuetAnswer = [[-10, 1], [10, 1], [-10, 1.5], [-8, 0.5]];
  const highDuetRun = [[9, 0.5], [-9, 0.5], [-8, 0.5], [-10, 0.5], [9, 0.5], [-9, 0.5], [-8, 0.5], [9, 0.5]];
  const heldAcrossBar = [[9, 2, { tie: true }], [9, 1], [9, 1]];

  function verse(section, question, answer, duet, duetHolds = []) {
    return [
      { section, label: `${section} · 起句`, bars: question, previewLyrics: titleLyrics },
      { label: `${section} · 应句`, bars: answer },
      { label: `${section} · 对唱`, bars: duet, lyricHolds: duetHolds },
    ];
  }

  return [
    ...verse("春天", lowQuestion, springAnswer, [
      ...lowDuetStart, shortResponse,
      [[-6, 0.5], [6, 1.5], [0, 1], [6, 0.5], [-5, 0.5]],
      [[0, 0.5], [-6, 0.25], [6, 0.25], [6, 2]],
    ], [20]),
    ...verse("夏天", lowQuestion, springAnswer, [
      ...lowDuetStart,
      [...heldResponse, [0, 1 / 3], [-6, 1 / 3], [-5, 1 / 3]],
      [[-6, 0.5], [6, 1.5], [0, 0.5], [6, 0.5], [6, 0.5], [-6, 0.5]],
      lowCadence,
    ], [21]),
    ...verse("秋天", highQuestion(1), [
      highAnswerPickup, highAnswerBar, [[9, 1.5], [-10, 0.5], [9, 1.5]],
    ], [
      highDuetPickup,
      [[-8, 0.5], [-9, 0.5], [9, 0.5], [-9, 0.5], [9, 0.5], [-9, 1], [9, 0.5]],
      highDuetAnswer, highDuetRun, heldAcrossBar,
      [[-9, 2], [0, 1]], // 略去器乐间奏，留一拍换气，再接冬天的弱起。
    ]),
    ...verse("冬天", lowQuestion, winterAnswer, [
      ...lowDuetStart, shortResponse,
      [[-6, 0.5], [6, 0.5], [6, 2, { tie: true }], [6, 0.5], [-6, 0.5]],
      lowCadence,
    ], [19]),
    ...verse("童年", highQuestion(1), [
      highAnswerPickup,
      [[9, 0.5], [-9, 0.5], [-8, 0.5], [-10, 0.5], [9, 0.5], [-9, 0.5], [-8, 0.5], [-10, 0.5]],
      [[9, 1], [-10, 1], [9, 1.5]],
    ], [
      highDuetPickup, highAlternatingBar, highDuetAnswer, highDuetRun,
      [[-9, 1], [9, 1], [9, 1]],
    ]),
    ...verse("今生", highQuestion(1.5), [
      [[-9, 0.5]], highAnswerBar, [[9, 1.5], [-10, 0.5], [9, 2]],
    ], [
      highAlternatingBar, [[-10, 1], [10, 1], [-10, 2]],
      highDuetRun, heldAcrossBar, [[-9, 3]],
    ]),
    {
      section: "尾声", label: "尾声 · 合唱",
      previewLyrics: [...titleLyrics.slice(0, -1), { char: "过", notes: [7, 8, 9] }],
      bars: [
        pickup,
        [[9, 0.5], [-10, 0.5], [-10, 0.5], [9, 0.5], [10, 0.75], [-10, 0.25], [-10, 1, { tie: true }]],
        [[-10, 4, { tie: true }]],
      ],
    },
  ];
}
