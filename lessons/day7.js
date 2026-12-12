// Day 7：第一週總複習與「一、不」變調
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day7'] = {
  "badge": "D7",
  "title": "第一週總複習與「一、不」變調",
  "tag": "週複習",
  "subtitle": "Day 7 互動矯正課・掌握「一」與「不」在不同聲調前的自然變調規則",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "yí",
        "text": "一（一個）",
        "type": "四聲前變二聲",
        "speakWord": "一個",
        "speakPhrase": "一個朋友",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "yì",
        "text": "一（一天）",
        "type": "非四聲前變四聲",
        "speakWord": "一天",
        "speakPhrase": "一天時間",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「一」在第四聲「個 gè」前變第二聲 yí；在第一聲「天 tiān」前變第四聲 yì。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "bù",
        "text": "不（不好）",
        "type": "非四聲前讀原調",
        "speakWord": "不好",
        "speakPhrase": "不好意思",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "bú",
        "text": "不（不是）",
        "type": "四聲前變二聲",
        "speakWord": "不是",
        "speakPhrase": "不是這樣",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「不」在第四聲「是 shì」前變第二聲 bú；在其他聲調前讀原調 bù。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "yì",
        "text": "一（一起）",
        "type": "三聲前變四聲",
        "speakWord": "一起",
        "speakPhrase": "我們一起",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "yí",
        "text": "一（一定）",
        "type": "四聲前變二聲",
        "speakWord": "一定",
        "speakPhrase": "一定可以",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "記住口訣：「四聲前變二聲，一二三聲前變四聲」。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "bú",
        "text": "不（不錯）",
        "type": "四聲前變二聲",
        "speakWord": "不錯",
        "speakPhrase": "真不錯",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "bù",
        "text": "不（不行）",
        "type": "二聲前讀四聲",
        "speakWord": "不行",
        "speakPhrase": "真的不行",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「錯 cuò」係四聲，所以前面嘅「不」讀第二聲 bú cuò。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "「一」變調",
      "title": "「一 yī」的三大讀音位置",
      "badge": "睇後面字聲調",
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
      "caption": "「一 yī」的三大讀音位置：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>讀原調 yī</strong>：單唸、數數（一二三）、序數（第一）。",
        "<strong>變 yí（2聲）</strong>：後面係第四聲（一個、一樣）。",
        "<strong>變 yì（4聲）</strong>：後面係一二三聲（一天、一年、一起）。"
      ],
      "tip": "香港人常把所有「一」都讀成第一聲，聽落會好似機械人，練熟變調即刻自然好多。",
      "syllables": [
        {
          "label": "yī 第一",
          "speak": "第一",
          "audio": ""
        },
        {
          "label": "yí yàng 一樣",
          "speak": "一樣",
          "audio": ""
        },
        {
          "label": "yì tiān 一天",
          "speak": "一天",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "「不」變調",
      "title": "「不 bù」的變調規則",
      "badge": "四聲前變二聲",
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
      "caption": "「不 bù」的變調規則：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>變 bú（2聲）</strong>：後面係第四聲（不是、不要、不錯）。",
        "<strong>讀原調 bù（4聲）</strong>：單唸或後面係一二三聲（不多、不來、不好）。"
      ],
      "tip": "記住「不是 bú shì」同「不要 bú yào」，幾乎日日講話都會用到！",
      "syllables": [
        {
          "label": "bú shì 不是",
          "speak": "不是",
          "audio": ""
        },
        {
          "label": "bù hǎo 不好",
          "speak": "不好",
          "audio": ""
        },
        {
          "label": "bú cuò 不錯",
          "speak": "不錯",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "一不混用",
      "pinyin": "Yí gè rén bú pà.",
      "hanzi": "一個人不怕。",
      "note": "重點：「一個 yí gè」「不怕 bú pà」均在四聲前變二聲。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "一字變調",
      "pinyin": "Yì tiān yì nián yì qǐ.",
      "hanzi": "一天一年一起。",
      "note": "重點：三個「一」在 1、2、3 聲前全部變讀第四聲 yì。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "不字練習",
      "pinyin": "Bù dǒng jiù bú yào wèn.",
      "hanzi": "不懂就不要問。",
      "note": "重點：「不懂 bù dǒng」「不要 bú yào」。",
      "audio": ""
    }
  ]
};
