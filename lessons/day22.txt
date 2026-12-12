// Day 22：三聲連讀變調實戰
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day22'] = {
  "badge": "D22",
  "title": "三聲連讀變調實戰",
  "tag": "三聲變調",
  "subtitle": "Day 22 互動矯正課・掌握兩字三聲與三字三聲的實際調值節奏",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "nǐhǎo",
        "text": "你好（問候）",
        "type": "變調為 2+3 聲",
        "speakWord": "你好",
        "speakPhrase": "你好嗎",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "nǐhào",
        "text": "擬好（起草好）",
        "type": "3+4 聲無變調",
        "speakWord": "擬好",
        "speakPhrase": "已經擬好",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "兩個三聲相連，前字「你」必須變成第二聲 ní hǎo。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "kěyǐ",
        "text": "可以（允許）",
        "type": "變調為 2+3 聲",
        "speakWord": "可以",
        "speakPhrase": "可以幫你",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "kěyì",
        "text": "刻意（故意）",
        "type": "4+4 聲對比",
        "speakWord": "刻意",
        "speakPhrase": "不是刻意的",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「可以」讀成 ké yǐ（二聲加三聲）；「刻意」係 kè yì。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zhǎnlǎn",
        "text": "展覽（看展覽）",
        "type": "變調為 2+3 聲",
        "speakWord": "展覽",
        "speakPhrase": "看展覽",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zhànlàn",
        "text": "戰亂（紛亂）",
        "type": "4+4 聲對比",
        "speakWord": "戰亂",
        "speakPhrase": "經歷戰亂",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「展 zhǎn」同「覽 lǎn」都係三聲，實際讀成 zhán lǎn。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "shuǐguǒ",
        "text": "水果（吃水果）",
        "type": "變調為 2+3 聲",
        "speakWord": "水果",
        "speakPhrase": "新鮮水果",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shuìguò",
        "text": "睡過（睡過頭）",
        "type": "4+4 聲對比",
        "speakWord": "睡過",
        "speakPhrase": "昨天睡過頭",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「水 shuǐ」在「果 guǒ」前變二聲 shuí guǒ。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "兩字三聲 (2+3)",
      "title": "兩字三聲連讀：3 + 3 → 2 + 3",
      "badge": "前字變二聲",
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
      "caption": "兩字三聲連讀：3 + 3 → 2 + 3：舌尖平伸抵下齒背",
      "items": [
        "<strong>例子</strong>：你好（ní hǎo）、可以（ké yǐ）、水果（shuí guǒ）。",
        "<strong>原因</strong>：連續兩個低谷太費力，自然將第一字推高成二聲。"
      ],
      "tip": "記住唔好將前字讀得太重，輕快揚起就可以。",
      "syllables": [
        {
          "label": "ní hǎo 你好",
          "speak": "你好",
          "audio": ""
        },
        {
          "label": "ké yǐ 可以",
          "speak": "可以",
          "audio": ""
        },
        {
          "label": "shuí guǒ 水果",
          "speak": "水果",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "三字三聲 (2+2+3 / 3+2+3)",
      "title": "三字三聲連讀：視乎詞語結構",
      "badge": "依詞界分組",
      "badgeClass": "bg-rose-100 text-rose-800",
      "cardClass": "rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-rose-900 text-base",
      "listClass": "text-sm text-rose-900 space-y-1.5 list-disc list-inside",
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
      "caption": "三字三聲連讀：視乎詞語結構：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>2 + 1 結構</strong>（如展覽館）：前兩字變二聲 → zhán lán guǎn。",
        "<strong>1 + 2 結構</strong>（如我很好）：首字半上，第二字變二聲 → wǒ hén hǎo。"
      ],
      "tip": "按意思停頓分組就唔會亂：邊兩個字痴埋一齊，就跟兩字規則變。",
      "syllables": [
        {
          "label": "zhánlán guǎn 展覽館",
          "speak": "展覽館",
          "audio": ""
        },
        {
          "label": "wǒ hén hǎo 我很好",
          "speak": "我很好",
          "audio": ""
        },
        {
          "label": "xiǎo lǎo hǔ 小老虎",
          "speak": "小老虎",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "兩字變調",
      "pinyin": "Nǐ hǎo, kéyǐ mǎi shuǐguǒ ma?",
      "hanzi": "你好，可以買水果嗎？",
      "note": "重點：「你好、可以、買水（果）」全部順暢變調。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "三字變調",
      "pinyin": "Wǒ hěn xiǎng qù zhǎnlǎnguǎn.",
      "hanzi": "我很想去展覽館。",
      "note": "重點：「展覽館」讀成 zhánlán guǎn。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Zǒnglǐ hěn yǒuhǎo.",
      "hanzi": "總理很友好。",
      "note": "重點：練準多三聲連續語流。",
      "audio": ""
    }
  ]
};
