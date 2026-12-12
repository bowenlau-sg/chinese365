// Day 10：平舌 z/c/s vs 翹舌 zh/ch/sh
// 【AI 標準發音預留接口說明】
// 每個項目內的 `audio` 欄位均可填入：
// 1. 相對音訊檔案路徑（例如 'audio/day10/zhi.mp3'）
// 2. 或 Base64 Data URI（例如 'data:audio/mpeg;base64,...'）
// 若 `audio` 留空（""），網頁會自動使用瀏覽器內建普通話語音（zh-CN）作備用示範。

window.CHINESE365_LESSONS['day10'] = {
  badge: 'D10',
  title: '平舌 z/c/s vs 翹舌 zh/ch/sh',
  tag: '港人高頻雷區',
  subtitle: 'Day 10 互動矯正課・先聽辨、再對位、後錄音自檢',

  quizQuestions: [
    {
      targetSide: 'A',
      optA: { pinyin: 'zhī', text: '知（知道）', type: '翹舌音', speak: '知道的知', audio: '' },
      optB: { pinyin: 'zī', text: '資（資本）', type: '平舌音', speak: '資本的資', audio: '' },
      explain: '「知 zhī」係翹舌音，舌尖要捲起抵住硬顎前部；「資 zī」係平舌音，舌尖平放抵下齒背。'
    },
    {
      targetSide: 'B',
      optA: { pinyin: 'chī', text: '吃（吃飯）', type: '翹舌音', speak: '吃飯的吃', audio: '' },
      optB: { pinyin: 'cī', text: '疵（瑕疵）', type: '平舌音', speak: '瑕疵的疵', audio: '' },
      explain: '「疵 cī」係平舌送氣音，氣流從平放嘅舌尖同齒背之間噴出；「吃 chī」就要捲舌送氣。'
    },
    {
      targetSide: 'A',
      optA: { pinyin: 'shí', text: '十（十點）', type: '翹舌音', speak: '十點的十', audio: '' },
      optB: { pinyin: 'sì', text: '四（四點）', type: '平舌音', speak: '四點的四', audio: '' },
      explain: '「十 shí」除咗係翹舌音 sh，仲係第二聲（陽平）；「四 sì」係平舌音 s 加第四聲。'
    },
    {
      targetSide: 'B',
      optA: { pinyin: 'zhāng', text: '張（張開）', type: '翹舌音', speak: '張', audio: '' },
      optB: { pinyin: 'zāng', text: '髒（弄髒）', type: '平舌音', speak: '髒', audio: '' },
      explain: '「髒 zāng」係平舌音 z，舌尖唔可以捲起；「張 zhāng」係翹舌音 zh。'
    },
    {
      targetSide: 'A',
      optA: { pinyin: 'chán', text: '禪（禪意）', type: '翹舌音', speak: '禪', audio: '' },
      optB: { pinyin: 'cán', text: '殘（殘留）', type: '平舌音', speak: '殘', audio: '' },
      explain: '兩者韻母同聲調都一樣（án），唯一分別在於 ch 要捲舌、c 要平舌。'
    },
    {
      targetSide: 'A',
      optA: { pinyin: 'shān', text: '山（爬山）', type: '翹舌音', speak: '山', audio: '' },
      optB: { pinyin: 'sān', text: '三（三個）', type: '平舌音', speak: '三', audio: '' },
      explain: '香港人最易將「爬山 shān」讀成「爬三 sān」。記住「山」要捲舌！'
    }
  ],

  mouthGuide: {
    flat: {
      btnLabel: '平舌 z / c / s',
      title: '平舌音（舌尖前音）：z / c / s',
      badge: '舌尖平伸',
      badgeClass: 'bg-sky-100 text-sky-800',
      cardClass: 'rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2.5',
      titleClass: 'font-bold text-sky-900 text-base',
      listClass: 'text-sm text-sky-900 space-y-1.5 list-disc list-inside',
      tonguePath: 'M 68 134 Q 115 112, 175 118 Q 225 124, 240 185 L 95 185 Q 75 155, 68 134 Z',
      contactDot: { cx: 68, cy: 128, fill: '#0284c7' },
      contactLabel: { x: 78, y: 108, text: '舌尖平伸抵下齒背', fill: '#0369a1' },
      palateOpacity: 0.15,
      caption: '平舌音：舌尖放平，輕輕頂住下門牙背面，氣流從窄縫擠出。',
      items: [
        '<strong>z（不送氣）</strong>：似粵語「資」的聲母，但更短促集中。',
        '<strong>c（送氣）</strong>：似粵語「雌」的聲母，氣流強勁吐出。',
        '<strong>s（擦音）</strong>：似粵語「思」的聲母，持續平穩送氣。'
      ],
      tip: '粵語沒有翹舌音，香港人讀 z/c/s 通常問題不大，但要留意唔好受前後字影響而「懶音」或者過度咬舌。',
      syllables: [
        { label: 'zī 資', speak: '資', audio: '' },
        { label: 'cī 雌', speak: '雌', audio: '' },
        { label: 'sī 思', speak: '思', audio: '' }
      ]
    },
    retro: {
      btnLabel: '翹舌 zh / ch / sh',
      title: '翹舌音（舌尖後音）：zh / ch / sh',
      badge: '舌尖上捲',
      badgeClass: 'bg-rose-100 text-rose-800',
      cardClass: 'rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5',
      titleClass: 'font-bold text-rose-900 text-base',
      listClass: 'text-sm text-rose-900 space-y-1.5 list-disc list-inside',
      tonguePath: 'M 105 63 Q 115 88, 165 96 Q 225 108, 240 185 L 95 185 Q 88 120, 105 63 Z',
      contactDot: { cx: 106, cy: 61, fill: '#e11d48' },
      contactLabel: { x: 118, y: 74, text: '舌尖上捲抵硬顎前部', fill: '#be123c' },
      palateOpacity: 0.85,
      caption: '翹舌音：舌尖向上微捲，輕抵口腔上顎前端（牙肉後方凹位）。',
      items: [
        '<strong>zh（不送氣）</strong>：舌尖捲起頂住硬顎再放開，如「知道」。',
        '<strong>ch（送氣）</strong>：捲舌位置相同，但送出強氣流，如「吃飯」。',
        '<strong>sh（擦音）</strong>：舌尖捲起留一條小縫持續吹氣，如「老師」。'
      ],
      tip: '記住口訣：「捲舌唔係捲到喉嚨！」只需要將舌尖輕輕翹起約 45 度，掂到上門牙後方嘅硬顎就夠，雙唇保持自然唔好過分嘟嘴。',
      syllables: [
        { label: 'zhī 知', speak: '知', audio: '' },
        { label: 'chī 吃', speak: '吃', audio: '' },
        { label: 'shī 詩', speak: '詩', audio: '' }
      ]
    }
  },

  practicePhrases: [
    {
      id: 'p1',
      tag: '高頻詞句',
      pinyin: 'Wǒ fēicháng zhīchí zhège juédìng.',
      hanzi: '我非常支持這個決定。',
      note: '重點：「常 cháng、支 zhī、持 chí、這 zhè」連續四個翹舌音，注意舌尖保持捲起。',
      audio: ''
    },
    {
      id: 'p2',
      tag: '經典繞口令',
      pinyin: 'Sì shì sì, shí shì shí.',
      hanzi: '四是四，十是十。',
      note: '重點：迅速切換平舌「四 sì」與翹舌「是 shì、十 shí」，切忌全部讀成 s。',
      audio: ''
    },
    {
      id: 'p3',
      tag: '生活實用句',
      pinyin: 'Chīfàn de shíhou xiǎoxīn yúcì.',
      hanzi: '吃飯的時候小心魚刺。',
      note: '重點：「吃 chī、時 shí」要翹舌，「刺 cì」要立刻放平舌尖送氣。',
      audio: ''
    }
  ]
};
