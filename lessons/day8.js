// Day 8：送氣與不送氣音 b/p, d/t, g/k
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day8'] = {
  "badge": "D8",
  "title": "送氣與不送氣音 b/p, d/t, g/k",
  "tag": "塞音聲母",
  "subtitle": "Day 8 互動矯正課・鞏固拼音符號與粵語送氣概念對應，防止混淆 p/b 拼寫",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "bā",
        "text": "八（八點）",
        "type": "不送氣 b",
        "speakWord": "八",
        "speakPhrase": "八點",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "pā",
        "text": "趴（趴下）",
        "type": "送氣 p",
        "speakWord": "趴",
        "speakPhrase": "趴下",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "漢語拼音嘅 b 係清不送氣音（似粵語 b），p 要強力噴氣。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "dà",
        "text": "大（大雨）",
        "type": "不送氣 d",
        "speakWord": "大",
        "speakPhrase": "大雨",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "tà",
        "text": "踏（踏實）",
        "type": "送氣 t",
        "speakWord": "踏",
        "speakPhrase": "踏實",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "d 舌尖抵上齒齦輕彈；t 要送出一股明顯氣流。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "gē",
        "text": "哥（表哥）",
        "type": "不送氣 g",
        "speakWord": "哥",
        "speakPhrase": "表哥",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "kē",
        "text": "科（科技）",
        "type": "送氣 k",
        "speakWord": "科",
        "speakPhrase": "科技",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "g/k 同樣係舌根音，分別在於放開瞬間有無強氣流衝出。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "bù",
        "text": "步（腳步）",
        "type": "不送氣 b",
        "speakWord": "步",
        "speakPhrase": "腳步",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "pù",
        "text": "鋪（店鋪）",
        "type": "送氣 p",
        "speakWord": "鋪",
        "speakPhrase": "店鋪",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "對比雙唇音「步 bù」同「鋪 pù」。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "不送氣 b/d/g",
      "title": "不送氣清塞音：b / d / g",
      "badge": "氣流弱",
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
      "caption": "不送氣清塞音：b / d / g：舌尖平伸抵下齒背",
      "items": [
        "<strong>發音特徵</strong>：阻礙放開時氣流微弱，紙張放嘴前唔會郁。",
        "<strong>拼音注意</strong>：唔好受英文 b/d/g 濁音影響。"
      ],
      "tip": "香港人發呢組音通常好準，重點係記實拼音字母拼法。",
      "syllables": [
        {
          "label": "bā 八",
          "speak": "八",
          "audio": ""
        },
        {
          "label": "dà 大",
          "speak": "大",
          "audio": ""
        },
        {
          "label": "gē 哥",
          "speak": "哥",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "送氣 p/t/k",
      "title": "送氣清塞音：p / t / k",
      "badge": "強氣流噴出",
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
      "caption": "送氣清塞音：p / t / k：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>發音特徵</strong>：放開阻礙時有一股強氣流衝出，紙張放嘴前會被吹郁。",
        "<strong>練習</strong>：手背放嘴前感受氣流。"
      ],
      "tip": "確保送氣音夠飽滿，與不送氣音拉開明顯對比。",
      "syllables": [
        {
          "label": "pā 趴",
          "speak": "趴",
          "audio": ""
        },
        {
          "label": "tā 他",
          "speak": "他",
          "audio": ""
        },
        {
          "label": "kē 科",
          "speak": "科",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "送氣對比",
      "pinyin": "Bàba pǎobù.",
      "hanzi": "爸爸跑步。",
      "note": "重點：「爸 b」不送氣，「跑 p」強送氣，「步 b」不送氣。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Dìdi tī qiú.",
      "hanzi": "弟弟踢球。",
      "note": "重點：對比 d 與 t。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Gēge kǎoshì.",
      "hanzi": "哥哥考試。",
      "note": "重點：對比舌根音 g 與 k。",
      "audio": ""
    }
  ]
};
