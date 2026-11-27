"use strict";

(() => {
  // 1=A4。中音 2、3、5、6、7 对应 -4、5、6、-6、-7，
  // 高音 1、2、3、5、6 对应 7、-8、8、9、-10。末段沿用同一调。
  // 按唱句分行，行首的弱起与上一行的末尾共用一个小节。
  const tie = (hole, beats) => [hole, beats, { tie: true }];
  const versePickup = [[5, 0.25], [6, 0.25]];
  const verseOpening = [
    versePickup,
    [[-6, 1], [0, 0.5], [-6, 0.25], [7, 0.25], [-7, 0.5], [6, 0.5], [0, 0.25], [-4, 0.25], [6, 0.25], [5, 0.25]],
    [tie(5, 1), [0, 2.5], ...versePickup],
    [[-6, 1], [0, 0.5], [-6, 0.25], [7, 0.25], [-7, 0.5], [6, 0.5], [-8, 0.75], [-7, 0.25]],
    [[7, 2], [0, 1.5]],
  ];
  const answerPickup = [[-6, 0.25], [7, 0.25]];
  const answerLead = [[-8, 1], [8, 0.5], [7, 0.25], [-8, 1.25], [0, 0.5], [7, 0.25]];
  const firstAnswer = [
    answerPickup, [...answerLead, [-7, 0.25]],
    [[6, 0.5], [5, 0.5], [-8, 0.5], [-7, 0.25], [7, 1.25], [0, 0.5]],
  ];
  const laterAnswer = [
    answerPickup, [...answerLead, [-8, 0.25]],
    [[8, 0.5], [-7, 0.5], [-7, 0.5], [6, 0.25], [7, 1.25], [0, 0.5]],
  ];
  const endingLead = [[-6, 1], [0, 0.5], [-6, 0.25], [7, 0.25], [-7, 0.5]];
  const verseCadence = [...endingLead, [6, 0.25], [6, 1], [5, 0.25]];
  const thirdVerseCadence = [...endingLead, [6, 1], [6, 0.25], [5, 0.25]];
  function verseEnding(cadence, rest) {
    return [[[6, 0.25], [6, 0.25]], cadence, [[-6, 2], [0, rest]]];
  }
  const openingWords = [{ char: "你", notes: [0] }, { char: "和", notes: [1] }, { char: "我", notes: [2] }];

  const chorusPickup = [[7, 0.5], [7, 0.5], [-6, 0.5]];
  const quickNotes = [[-8, 0.25], [8, 0.25], [-8, 0.25], [8, 0.25], [-8, 0.5]];
  const chorusRun = [...quickNotes, [7, 0.25], [-6, 0.25], ...quickNotes, [7, 0.25], [-7, 0.25]];
  const chorusOpening = [
    chorusPickup, chorusRun,
    [[6, 0.25], [5, 0.25], [5, 0.5], [-8, 0.5], [-7, 0.25], [7, 0.75], [6, 0.5], [-6, 0.5], [7, 0.5]],
  ];
  const highPhrase = [
    [...quickNotes, [9, 0.25], [-10, 0.25], [9, 0.25], [-10, 0.25], [8, 0.5], [0, 0.25], [-8, 0.25], [9, 0.25], [8, 0.25]],
    [[8, 2], [0, 0.5]],
  ];
  const finalHighPhrase = [
    [...quickNotes, [9, 0.25], [-10, 0.25], [9, 0.5], [8, 0.5], [0, 0.25], [-8, 0.25], [9, 0.5]],
    [tie(9, 0.5), [8, 1.5], [0, 0.5]],
  ];
  const chorusResponse = [
    chorusPickup, chorusRun,
    [[6, 0.25], [5, 0.25], [5, 0.5], [-8, 0.25], [-7, 0.25], [-7, 0.25], [7, 0.75], [6, 0.5], [-6, 0.5], [8, 0.25], [-8, 0.25]],
  ];
  const chorusCadence = [[-8, 1.5], [-8, 0.25], [8, 0.25], [-8, 0.25], [7, 0.25], [7, 0.75], [-6, 0.25], [-6, 0.25], [7, 0.25]];
  // 第一遍「知」跨过小节线，「音」随后重新起音。间奏留一小节，接下一段弱起。
  const firstChorusEnding = [chorusCadence, [tie(7, 0.5), [7, 3.5]], [[0, 3.5]]];
  const laterChorusEnding = [chorusCadence, [[7, 2], [0, 0.5]]];
  const highPhraseHolds = [18, 32, 34, 39];
  function chorus(section, highBars, highHolds, ending, previewLyrics) {
    return [
      { section, label: `${section} · 上句`, bars: [...chorusOpening, ...highBars], lyricHolds: highHolds },
      { label: `${section} · 下句`, bars: chorusResponse, lyricHolds: [18, 21, 27] },
      { label: `${section} · 收句`, bars: ending, lyricHolds: [4, 8], previewLyrics },
    ];
  }

  const song = {
    id: "human-resonance",
    title: "人间共鸣",
    credit: "董玉方 词 · 钱雷 曲 · 李健 演唱",
    description: "开头的「你」「和」分别吹第 5、6 孔，各占 ¼ 拍。接着在第 6 孔吸一拍，吹出「我」。可以先选每分钟 60 拍练习。",
    tags: ["A 调口琴", "无需压音", "4/4 拍"],
    lyricsUnderNotes: true,
    ...scoreWithLrcLibLyrics([
      { section: "主歌一", label: "主歌一 · 起句", bars: verseOpening, previewLyrics: openingWords },
      { label: "主歌一 · 应句", bars: firstAnswer },
      { label: "主歌一 · 收句", bars: verseEnding(verseCadence, 1.5), previewLyrics: [{ char: "共", notes: [9] }, { char: "鸣", notes: [10] }] },
      { section: "主歌二", label: "主歌二 · 起句", bars: verseOpening },
      { label: "主歌二 · 应句", bars: laterAnswer },
      { label: "主歌二 · 收句", bars: verseEnding(verseCadence, 0.5) },
      ...chorus("副歌一", highPhrase, highPhraseHolds, firstChorusEnding, [{ char: "知", notes: [7, 8, 9] }, { char: "音", notes: [10] }]),
      { section: "主歌三", label: "主歌三 · 起句", bars: verseOpening, previewLyrics: openingWords },
      { label: "主歌三 · 应句", bars: laterAnswer },
      { label: "主歌三 · 收句", bars: verseEnding(thirdVerseCadence, 0.5) },
      ...chorus("副歌二", highPhrase, highPhraseHolds, laterChorusEnding, [{ char: "知", notes: [7, 8] }, { char: "音", notes: [9] }]),
      ...chorus("末段副歌", finalHighPhrase, [18, 32], laterChorusEnding),
      {
        section: "尾声", label: "尾声 · 收句",
        bars: [
          [[6, 0.5], [-6, 0.5], [8, 0.5]],
          [[-8, 1.5], [-8, 0.25], [8, 0.25], [-8, 0.5], [7, 0.25], [-6, 1.25]],
          [[7, 1.5], [7, 2.5]], [tie(7, 4)],
        ],
        previewLyrics: [{ char: "相", notes: [9] }, { char: "认", notes: [10, 11] }],
      },
    ], 31806669, 0x2920a0cd),
  };
  const songs = window.HARMONICA_SONGS;
  const nextIndex = songs.findIndex((item) => item.id === "if-love-had-providence");
  songs.splice(nextIndex < 0 ? songs.length : nextIndex, 0, song);
})();
