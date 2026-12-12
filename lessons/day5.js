// Day 5：單韻母 a / o / e 精準口型
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day5'] = {
  "badge": "D5",
  "title": "單韻母 a / o / e 精準口型",
  "tag": "單韻母",
  "subtitle": "Day 5 互動矯正課・徹底矯正 e 誤讀為粵語「誒」，掌握 o 的圓唇收音",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "hē",
        "text": "喝（喝水）",
        "type": "單韻母 e",
        "speakWord": "喝",
        "speakPhrase": "喝水",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "hā",
        "text": "哈（哈哈）",
        "type": "單韻母 a",
        "speakWord": "哈",
        "speakPhrase": "哈哈",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "單韻母 e 嘴唇唔扁亦唔圓，舌根微後縮，絕非粵語「誒」。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "è",
        "text": "餓（肚餓）",
        "type": "單韻母 e",
        "speakWord": "餓",
        "speakPhrase": "肚餓",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "ò",
        "text": "哦（哦原來到）",
        "type": "單韻母 o",
        "speakWord": "哦",
        "speakPhrase": "哦原來係咁",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「餓 è」嘴微扁向兩邊輕拉；「哦 ò」雙唇保持圓形。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "gē",
        "text": "歌（唱歌）",
        "type": "單韻母 e",
        "speakWord": "歌",
        "speakPhrase": "唱歌",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "guō",
        "text": "鍋（火鍋）",
        "type": "複韻母 uo",
        "speakWord": "鍋",
        "speakPhrase": "火鍋",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「歌 gē」開口不圓唇；「鍋 guō」先圓唇 u 再滑向 o。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "kē",
        "text": "科（科學）",
        "type": "單韻母 e",
        "speakWord": "科",
        "speakPhrase": "科學",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "kě",
        "text": "渴（口渴）",
        "type": "第三聲 e",
        "speakWord": "渴",
        "speakPhrase": "口渴",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "兩者韻母都係標準央後不圓唇 e，分別在於聲調 1 vs 3。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "單韻母 e",
      "title": "單韻母 e（央後不圓唇音）",
      "badge": "舌後縮・嘴不圓",
      "badgeClass": "bg-sky-100 text-sky-800",
      "cardClass": "rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-sky-900 text-base",
      "listClass": "text-sm text-sky-900 space-y-1.5 list-disc list-inside",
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
      "caption": "單韻母 e（央後不圓唇音）：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>口型</strong>：上下牙齒微開，嘴角向兩側自然輕拉（微笑位）。",
        "<strong>常見錯音</strong>：讀成粵語「誒」或圓唇「柯」。"
      ],
      "tip": "試下讀「餓」嘅普通話：舌頭向後縮少少，聲帶震動發出清晰 e 音。",
      "syllables": [
        {
          "label": "gē 歌",
          "speak": "歌",
          "audio": ""
        },
        {
          "label": "hē 喝",
          "speak": "喝",
          "audio": ""
        },
        {
          "label": "è 餓",
          "speak": "餓",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "單韻母 o",
      "title": "單韻母 o（後圓唇音）",
      "badge": "雙唇圓定",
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
      "caption": "單韻母 o（後圓唇音）：雙唇嘟圓收細 (ü / u)",
      "items": [
        "<strong>口型</strong>：雙唇收圓突出，發音過程口型保持圓定唔郁。",
        "<strong>常見搭配</strong>：bō、pō、mō、fō。"
      ],
      "tip": "粵語無完全對應嘅單純圓唇 o，記得唔好滑去 u 音。",
      "syllables": [
        {
          "label": "bō 波",
          "speak": "波",
          "audio": ""
        },
        {
          "label": "pō 坡",
          "speak": "坡",
          "audio": ""
        },
        {
          "label": "mō 摸",
          "speak": "摸",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "韻母 e 專練",
      "pinyin": "Gēge hē kělè.",
      "hanzi": "哥哥喝可樂。",
      "note": "重點：四個字全含單韻母 e，保持嘴角輕拉不圓唇。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "圓唇 o 專練",
      "pinyin": "Bōluó hěn tián.",
      "hanzi": "菠蘿很甜。",
      "note": "重點：「菠 bō」保持圓唇。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組對比",
      "pinyin": "È le jiù hē zhōu.",
      "hanzi": "餓了就喝粥。",
      "note": "重點：注意「餓 è」與「喝 hē」的純淨 e 音。",
      "audio": ""
    }
  ]
};
