// Day 15：前響複韻母 ai / ei / ao / ou
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day15'] = {
  "badge": "D15",
  "title": "前響複韻母 ai / ei / ao / ou",
  "tag": "前響複韻母",
  "subtitle": "Day 15 互動矯正課・修正受粵語影響將複韻母讀得過短或單元音化，確保滑音完整",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "mǎi",
        "text": "買（買菜）",
        "type": "複韻母 ai",
        "speakWord": "買",
        "speakPhrase": "買菜",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "měi",
        "text": "美（美麗）",
        "type": "複韻母 ei",
        "speakWord": "美",
        "speakPhrase": "美麗",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "ai 開口較大由 a 滑向 i；ei 開口較細由 e 滑向 i。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "bāo",
        "text": "包（書包）",
        "type": "複韻母 ao",
        "speakWord": "包",
        "speakPhrase": "書包",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "bō",
        "text": "波（波浪）",
        "type": "單韻母 o",
        "speakWord": "波",
        "speakPhrase": "波浪",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "ao 必須有明顯由大口 a 收圓去 u/o 嘅滑動過程。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "kǒu",
        "text": "口（門口）",
        "type": "複韻母 ou",
        "speakWord": "口",
        "speakPhrase": "門口",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "kǎo",
        "text": "考（考試）",
        "type": "複韻母 ao",
        "speakWord": "考",
        "speakPhrase": "考試",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「口 kǒu」由 o 滑向 u，唇形始終偏圓；「考 kǎo」起音張大口 a。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "fēi",
        "text": "飛（飛翔）",
        "type": "複韻母 ei",
        "speakWord": "飛",
        "speakPhrase": "飛翔",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "fā",
        "text": "發（發展）",
        "type": "單韻母 a",
        "speakWord": "發",
        "speakPhrase": "發展",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「飛 fēi」口型有向前收窄嘅滑動；「發 fā」口型固定張開。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "ai / ei 滑向 i",
      "title": "前響複韻母：ai 與 ei",
      "badge": "前響後輕滑",
      "badgeClass": "bg-sky-100 text-sky-800",
      "cardClass": "rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-sky-900 text-base",
      "listClass": "text-sm text-sky-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 68 134 Q 115 112, 175 118 Q 225 124, 240 185 L 95 185 Q 75 155, 68 134 Z",
      "contactDot": {
        "cx": 68,
        "cy": 128,
        "fill": "#0284c7"
      },
      "contactLabel": {
        "x": 78,
        "y": 108,
        "text": "舌尖平伸抵下齒背",
        "fill": "#0369a1"
      },
      "palateOpacity": 0.15,
      "lipRound": false,
      "caption": "前響複韻母：ai 與 ei：舌尖平伸抵下齒背",
      "items": [
        "<strong>發音規律</strong>：第一個元音清晰響亮，第二個元音輕短收尾。",
        "<strong>ai</strong>：開口 a 滑向扁唇 i（來 lái、海 hǎi）。",
        "<strong>ei</strong>：半開 e 滑向 i（北 běi、給 gěi）。"
      ],
      "tip": "香港人讀「給 gěi」或「每 měi」常不夠飽滿，記得滑音要完整。",
      "syllables": [
        {
          "label": "lái 來",
          "speak": "來",
          "audio": ""
        },
        {
          "label": "měi 美",
          "speak": "美",
          "audio": ""
        },
        {
          "label": "gěi 給",
          "speak": "給",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "ao / ou 滑向 u",
      "title": "前響複韻母：ao 與 ou",
      "badge": "收圓唇尾音",
      "badgeClass": "bg-rose-100 text-rose-800",
      "cardClass": "rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-rose-900 text-base",
      "listClass": "text-sm text-rose-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 76 108 Q 125 96, 178 112 Q 225 124, 240 185 L 95 185 Q 80 140, 76 108 Z",
      "contactDot": {
        "cx": 44,
        "cy": 114,
        "fill": "#e11d48"
      },
      "contactLabel": {
        "x": 58,
        "y": 100,
        "text": "雙唇嘟圓收細 (ü / u)",
        "fill": "#be123c"
      },
      "palateOpacity": 0.25,
      "lipRound": true,
      "caption": "前響複韻母：ao 與 ou：雙唇嘟圓收細 (ü / u)",
      "items": [
        "<strong>ao</strong>：張大口 a 再快速收圓嘴唇向 u（好 hǎo、高 gāo）。",
        "<strong>ou</strong>：由圓唇 o 再收緊去 u（走 zǒu、都 dōu）。"
      ],
      "tip": "注意「都 dōu」唔好讀成單韻母 o，必須有收緊圓唇嘅 ou 過程。",
      "syllables": [
        {
          "label": "hǎo 好",
          "speak": "好",
          "audio": ""
        },
        {
          "label": "dōu 都",
          "speak": "都",
          "audio": ""
        },
        {
          "label": "zǒu 走",
          "speak": "走",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "複韻母串連",
      "pinyin": "Dàjiā dōu lái mǎi hǎo dōngxi.",
      "hanzi": "大家都來買好東西。",
      "note": "重點：「都 dōu、來 lái、買 mǎi、好 hǎo」滑音飽滿。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Běijīng de lǎobǎn.",
      "hanzi": "北京的老闆。",
      "note": "重點：對比 ei 與 ao。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Zǒu zài hǎibiān.",
      "hanzi": "走在海邊。",
      "note": "重點：「走 zǒu」收圓，「海 hǎi」收扁。",
      "audio": ""
    }
  ]
};
