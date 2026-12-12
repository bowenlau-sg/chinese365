// Day 13：易混聲母專項：n / l 與 f / h
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day13'] = {
  "badge": "D13",
  "title": "易混聲母專項：n / l 與 f / h",
  "tag": "易混聲母",
  "subtitle": "Day 13 互動矯正課・排查「男/藍」「發/花」等偶發混淆詞，確認鼻邊音氣流方向",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "nán",
        "text": "男（男生）",
        "type": "鼻音 n",
        "speakWord": "男",
        "speakPhrase": "男生",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "lán",
        "text": "藍（藍色）",
        "type": "邊音 l",
        "speakWord": "藍",
        "speakPhrase": "藍色",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "發 n 時氣流從鼻腔出；發 l 時舌尖頂住上齒齦，氣流從舌頭兩邊出。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "fā",
        "text": "發（出發）",
        "type": "唇齒音 f",
        "speakWord": "發",
        "speakPhrase": "出發",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "huā",
        "text": "花（開花）",
        "type": "舌根音 h",
        "speakWord": "花",
        "speakPhrase": "開花",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「發 fā」上牙輕咬下唇；「花 huā」舌根微抬圓唇。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "nǚ",
        "text": "女（女生）",
        "type": "鼻音 n",
        "speakWord": "女",
        "speakPhrase": "女生",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "lǚ",
        "text": "旅（旅遊）",
        "type": "邊音 l",
        "speakWord": "旅",
        "speakPhrase": "旅遊",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "兩者都可以直接配 ü（唔省寫兩點），留意鼻音 vs 邊音。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "fēi",
        "text": "飛（起飛）",
        "type": "唇齒音 f",
        "speakWord": "飛",
        "speakPhrase": "起飛",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "huī",
        "text": "灰（灰色）",
        "type": "舌根音 h",
        "speakWord": "灰",
        "speakPhrase": "灰色",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「飛 fēi」上齒輕觸下唇；「灰 huī」用舌根與圓唇 u 起音。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "鼻音 n / 唇齒 f",
      "title": "鼻音 n 與唇齒音 f",
      "badge": "氣流經鼻 / 咬唇",
      "badgeClass": "bg-sky-100 text-sky-800",
      "cardClass": "rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-sky-900 text-base",
      "listClass": "text-sm text-sky-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 72 82 Q 118 100, 175 112 Q 225 124, 240 185 L 95 185 Q 78 130, 72 82 Z",
      "contactDot": {
        "cx": 72,
        "cy": 80,
        "fill": "#0284c7"
      },
      "contactLabel": {
        "x": 82,
        "y": 72,
        "text": "收尾舌尖頂住上齒齦 (-n)",
        "fill": "#0369a1"
      },
      "palateOpacity": 0.35,
      "lipRound": false,
      "caption": "鼻音 n 與唇齒音 f：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>n</strong>：舌尖緊貼上齒齦，氣流完全由鼻腔透出（捏住鼻就發唔出）。",
        "<strong>f</strong>：上門牙輕輕接觸下嘴唇內側吹氣。"
      ],
      "tip": "有懶音習慣嘅朋友，試下捏住鼻讀「男」感受鼻腔共鳴。",
      "syllables": [
        {
          "label": "nán 男",
          "speak": "男",
          "audio": ""
        },
        {
          "label": "nǚ 女",
          "speak": "女",
          "audio": ""
        },
        {
          "label": "fā 發",
          "speak": "發",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "邊音 l / 舌根 h",
      "title": "邊音 l 與舌根音 h",
      "badge": "氣流經舌邊 / 舌根",
      "badgeClass": "bg-rose-100 text-rose-800",
      "cardClass": "rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-rose-900 text-base",
      "listClass": "text-sm text-rose-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 88 145 Q 145 135, 192 78 Q 230 98, 240 185 L 95 185 Q 88 162, 88 145 Z",
      "contactDot": {
        "cx": 192,
        "cy": 76,
        "fill": "#e11d48"
      },
      "contactLabel": {
        "x": 152,
        "y": 64,
        "text": "舌根後縮抵軟顎 (-ng)",
        "fill": "#be123c"
      },
      "palateOpacity": 0.75,
      "lipRound": false,
      "caption": "邊音 l 與舌根音 h：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>l</strong>：舌尖頂上齒齦，氣流從舌頭兩側流出（捏鼻依然讀到）。",
        "<strong>h</strong>：雙唇唔相碰，氣流從舌根同軟顎之間擦出。"
      ],
      "tip": "讀「灰 huī」或「花 huā」時上牙千祈唔好掂到下唇。",
      "syllables": [
        {
          "label": "lán 藍",
          "speak": "藍",
          "audio": ""
        },
        {
          "label": "lǚ 旅",
          "speak": "旅",
          "audio": ""
        },
        {
          "label": "huā 花",
          "speak": "花",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "鼻邊音對比",
      "pinyin": "Nán tóngxué chuān lán yīfu.",
      "hanzi": "男同學穿藍衣服。",
      "note": "重點：對比「男 nán」與「藍 lán」。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "唇齒舌根",
      "pinyin": "Fēijī chuānguò huīyún.",
      "hanzi": "飛機穿過灰雲。",
      "note": "重點：分清「飛 fēi」與「灰 huī」。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Nǚshēng qù lǚyóu.",
      "hanzi": "女生去旅遊。",
      "note": "重點：練準「女 nǚ」與「旅 lǚ」兩組 ü 音。",
      "audio": ""
    }
  ]
};
