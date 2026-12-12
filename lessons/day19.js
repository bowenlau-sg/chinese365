// Day 19：三合韻母與省寫規則 iu / ui / un
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day19'] = {
  "badge": "D19",
  "title": "三合韻母與省寫規則 iu / ui / un",
  "tag": "三合與省寫",
  "subtitle": "Day 19 互動矯正課・掌握 iou/uei/uen 省寫拼法及實際發音，避免漏讀中間介音",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "liù",
        "text": "六（六點）",
        "type": "iou 省寫為 iu",
        "speakWord": "六",
        "speakPhrase": "六點",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "lù",
        "text": "路（馬路）",
        "type": "單韻母 u",
        "speakWord": "路",
        "speakPhrase": "馬路",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "iu 實際讀音係 iou（中間有個暗含 o/e 過渡音），唔係單純 u。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "shuǐ",
        "text": "水（飲水）",
        "type": "uei 省寫為 ui",
        "speakWord": "水",
        "speakPhrase": "飲水",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shěi",
        "text": "誰（是誰）",
        "type": "複韻母 ei",
        "speakWord": "誰",
        "speakPhrase": "是誰",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "ui 實際讀音係 uei（先圓唇 u 再滑向 ei），千祈唔好漏咗 u。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "jiǔ",
        "text": "九（九月）",
        "type": "iou 省寫為 iu",
        "speakWord": "九",
        "speakPhrase": "九月",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zǒu",
        "text": "走（走路）",
        "type": "複韻母 ou",
        "speakWord": "走",
        "speakPhrase": "走路",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「九 jiǔ」先有 i 介音再滑去 ou；「走 zǒu」無 i 介音。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "lún",
        "text": "輪（輪船）",
        "type": "uen 省寫為 un",
        "speakWord": "輪",
        "speakPhrase": "輪船",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "lóng",
        "text": "龍（巨龍）",
        "type": "後鼻音 ong",
        "speakWord": "龍",
        "speakPhrase": "巨龍",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「輪 lún」係前鼻音 uen，舌尖要頂前收尾。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "iu (實為 iou)",
      "title": "省寫規則一：iu 實讀 iou",
      "badge": "莫漏中間過渡",
      "badgeClass": "bg-sky-100 text-sky-800",
      "cardClass": "rounded-2xl bg-sky-50 border border-sky-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-sky-900 text-base",
      "listClass": "text-sm text-sky-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 78 118 Q 118 68, 168 84 Q 220 110, 240 185 L 95 185 Q 82 145, 78 118 Z",
      "contactDot": {
        "cx": 126,
        "cy": 68,
        "fill": "#0284c7"
      },
      "contactLabel": {
        "x": 124,
        "y": 56,
        "text": "舌面前部貼硬顎 (j/q/x)",
        "fill": "#0369a1"
      },
      "palateOpacity": 0.7,
      "lipRound": false,
      "caption": "省寫規則一：iu 實讀 iou：舌面前部貼硬顎 (j/q/x)",
      "items": [
        "<strong>拼音規定</strong>：iou 前面有聲母時省寫中間 o，寫作 iu（如六 liù、牛 niú）。",
        "<strong>發音提醒</strong>：由 i 滑向 o 再收圓 u，音色先至飽滿。"
      ],
      "tip": "特別係三聲同四聲（如「九 jiǔ、六 liù」），過渡音最明顯。",
      "syllables": [
        {
          "label": "liù 六",
          "speak": "六",
          "audio": ""
        },
        {
          "label": "jiǔ 九",
          "speak": "九",
          "audio": ""
        },
        {
          "label": "niú 牛",
          "speak": "牛",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "ui / un (實為 uei/uen)",
      "title": "省寫規則二：ui 與 un",
      "badge": "先圓唇 u 起步",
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
      "caption": "省寫規則二：ui 與 un：雙唇嘟圓收細 (ü / u)",
      "items": [
        "<strong>ui = uei</strong>：前面有聲母時省寫 e（如對 duì、回 huí、水 shuǐ）。",
        "<strong>un = uen</strong>：前面有聲母時省寫 e（如春 chūn、輪 lún）。"
      ],
      "tip": "讀「對 duì」時嘴唇必須先圓成 u，唔好直接讀成 dei。",
      "syllables": [
        {
          "label": "duì 對",
          "speak": "對",
          "audio": ""
        },
        {
          "label": "shuǐ 水",
          "speak": "水",
          "audio": ""
        },
        {
          "label": "chūn 春",
          "speak": "春",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "數字實戰",
      "pinyin": "Liù yuè jiǔ hào.",
      "hanzi": "六月九號。",
      "note": "重點：兩個字都係 iu（iou），確保過渡音完整。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Shuǐguǒ hěn xīnxiān.",
      "hanzi": "水果很新鮮。",
      "note": "重點：「水 shuǐ」先圓唇 u 再滑向 ei。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Chūntiān huí jiā.",
      "hanzi": "春天回家。",
      "note": "重點：「春 chūn」注意前鼻音 uen，「回 huí」注意 uei。",
      "audio": ""
    }
  ]
};
