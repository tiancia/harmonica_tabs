"use strict";

(() => {
  // 用户提供的 C 调 Paddy 谱移到标准 A 调琴，1=A4。
  // 低 5=3，低 6=-3 压两个半音，低 7=-3。中音 1 至 7 为 4、-4、5、-5、6、-6、-7。
  const lowLa = (beats) => [-3, beats, { bend: 2 }];
  const tie = (hole, beats) => [hole, beats, { tie: true }];
  const restBar = [[0, 1], [0, 1], [0, 1], [0, 1]];
  const opening = [
    [[0, 1], lowLa(0.5), [-3, 0.5], [4, 1], [6, 1]],
    [[-5, 2], [0, 1], [0, 1]],
    [[0, 1], [3, 0.5], lowLa(0.5), [-3, 1], [-5, 1]],
    [[5, 2], [0, 1], [0, 1]],
  ];
  const answerStart = [
    [[0, 1], [5, 0.5], [5, 0.5], [-6, 1], [6, 1]],
    [[-5, 1], [-4, 2], [0, 0.5], [4, 0.5]],
  ];
  const firstEnding = [
    ...answerStart,
    [[-3, 1], [4, 0.5], [-4, 0.5], tie(-4, 1), [-5, 1]],
    [[5, 3], [0, 1]],
  ];
  const secondEndingStart = [[-3, 1], [5, 0.5], [-4, 0.5], tie(-4, 1)];
  // 第 9 小节的「夜」从 1 落到低 7；第 34、68 小节的「湖」从低 7 回到 1。
  const secondEnding = [...answerStart, [...secondEndingStart, [4, 0.5], [-3, 0.5]], [lowLa(1)]];
  const titleEnding = {
    bars: [...answerStart, [...secondEndingStart, [-3, 0.5], [4, 0.5]], [lowLa(4)]],
    lyricHolds: [14],
    previewLyrics: [
      { char: "贝", notes: [9] }, { char: "加", notes: [10] }, { char: "尔", notes: [11, 12] },
      { char: "湖", notes: [13, 14] }, { char: "畔", notes: [15] },
    ],
  };

  const chorusPickup = [lowLa(0.5), lowLa(0.5), lowLa(1), [-6, 1]];
  function chorus(section, firstBar) {
    return [
      {
        section, label: `${section} · 起句`,
        bars: [
          firstBar, [[-6, 4]],
          [[0, 1], lowLa(0.5), [-6, 0.5], [-6, 1], [6, 1]], [[5, 3], [0, 1]],
        ],
      },
      { label: `${section} · 应句`, bars: firstEnding },
      {
        label: `${section} · 高音句`,
        bars: [
          [[0, 1], ...chorusPickup], [[-6, 3], [0, 1]],
          [[0, 1], [-7, 0.5], [7, 0.5], [-8, 1], [7, 1]], [[5, 3], [0, 1]],
        ],
      },
      {
        label: `${section} · 收句`,
        bars: [
          answerStart[0], [[-5, 1], [-4, 2], [0, 1]],
          [[6, 1], [-6, 0.5], [-7, 0.5], tie(-7, 1), [-7, 1]], [[8, 4]], [[-7, 4]], restBar,
        ],
        lyricHolds: [14], // 最后两个全音符共唱一字，中途换孔。
      },
    ];
  }

  const beforeInterlude = [
    {
      section: "主歌一", label: "主歌一 · 起句", bars: opening,
      previewLyrics: [{ char: "在", notes: [1] }, { char: "我", notes: [2] }],
    },
    { label: "主歌一 · 第一遍收句", bars: firstEnding },
    { section: "主歌二", label: "主歌二 · 反复起句", bars: opening },
    { label: "主歌二 · 第二遍收句", bars: secondEnding, lyricHolds: [14] },
    // 第 10 小节第一拍收在主歌的末字，第二拍进入副歌。分行处连续计拍。
    ...chorus("副歌一", chorusPickup),
    { section: "回唱", label: "回唱 · 起句", bars: opening },
    { label: "回唱 · 收句", ...titleEnding },
  ];
  // 第 36 至 43 小节是器乐间奏，跨小节的延音保留在孔位谱中。
  const interlude = {
    section: "间奏", label: "间奏 · 第 36 至 43 小节",
    bars: [
      restBar, [[0, 1], [-6, 2], [6, 1]], [[-5, 4]],
      [[0, 1], [4, 0.5], [5, 0.5], [6, 1], [-7, 0.5], [6, 0.5]],
      [tie(6, 1), [0, 1], [0, 1], [0, 1]],
      [[0, 1], [-4, 2], [4, 1]], [[-3, 4]], [[4, 4]],
    ],
  };
  const afterInterlude = [
    ...chorus("副歌二", [[0, 1], ...chorusPickup]),
    { section: "尾声", label: "尾声 · 起句", bars: opening },
    { label: "尾声 · 第一遍收句", ...titleEnding },
    { label: "尾声 · 第二遍收句", ...titleEnding },
  ];
  const { loadLyrics } = scoreWithLrcLibLyrics(
    [...beforeInterlude, ...afterInterlude], 29729076, 0x65d9fa5b,
    (text) => text.replace(/（[^）]*）/g, ""), // 括号中是伴唱回声，独奏谱只走主唱声部。
  );
  window.HARMONICA_SONGS.push({
    id: "lake-baikal",
    title: "贝加尔湖畔",
    credit: "李健 词曲、演唱",
    description: "原谱用 C 调 Paddy 口琴，这里转为标准 A 调琴。开头先休一拍，「在」和「我」都用第 3 孔吸气，各占半拍。「在」压低两个半音，唱到「我」时回到正常吸音。",
    tags: ["A 调口琴", "低音 6 需压音", "4/4 拍"],
    lyricsUnderNotes: true,
    phrases: [...beforeInterlude, interlude, ...afterInterlude],
    loadLyrics,
  });
})();
