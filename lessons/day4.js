// Day 4：第四聲（去聲）與入聲字派調
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day4'] = {
  "badge": "D4",
  "title": "第四聲（去聲）與入聲字派調",
  "tag": "聲調與入聲",
  "subtitle": "Day 4 互動矯正課・訓練去聲果斷急降感，理解粵語 -p/-t/-k 字在普通話的去向",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "shì",
        "text": "是（不是）",
        "type": "第四聲",
        "speakWord": "是",
        "speakPhrase": "不是",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shí",
        "text": "十（十月）",
        "type": "第二聲",
        "speakWord": "十",
        "speakPhrase": "十月",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「是 shì」去聲急降；「十 shí」入聲派入陽平，要上揚。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "kè",
        "text": "客（客人）",
        "type": "第四聲",
        "speakWord": "客",
        "speakPhrase": "客人",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "kě",
        "text": "可（可以）",
        "type": "第三聲",
        "speakWord": "可",
        "speakPhrase": "可以",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "粵語入聲「客 haak3」普通話讀 kè 第四聲，短促降落。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zuò",
        "text": "做（做事）",
        "type": "第四聲",
        "speakWord": "做",
        "speakPhrase": "做事",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zuó",
        "text": "昨（昨天）",
        "type": "第二聲",
        "speakWord": "昨",
        "speakPhrase": "昨天",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「做 zuò」去聲；「昨 zuó」係入聲字派入第二聲。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "dà",
        "text": "大（大家）",
        "type": "第四聲",
        "speakWord": "大",
        "speakPhrase": "大家",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "dā",
        "text": "搭（搭車）",
        "type": "第一聲",
        "speakWord": "搭",
        "speakPhrase": "搭車",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「搭 daap3」普通話變第一聲 dā；「大」係第四聲 dà。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "第四聲 51",
      "title": "去聲（51 全降調）",
      "badge": "高起急降",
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
      "caption": "去聲（51 全降調）：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>發音要領</strong>：從最高點 5 度直劈到 1 度，好似「係呀！」感歎。",
        "<strong>注意</strong>：唔好拖長，要乾脆利落。"
      ],
      "tip": "香港人讀第四聲常「唔夠狠」，降幅太細會令北方人聽落似第一聲。",
      "syllables": [
        {
          "label": "shì 是",
          "speak": "是",
          "audio": ""
        },
        {
          "label": "kè 客",
          "speak": "客",
          "audio": ""
        },
        {
          "label": "dà 大",
          "speak": "大",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "入聲字轉調",
      "title": "粵語入聲字（-p/-t/-k）派調",
      "badge": "韻尾消失",
      "badgeClass": "bg-rose-100 text-rose-800",
      "cardClass": "rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-rose-900 text-base",
      "listClass": "text-sm text-rose-900 space-y-1.5 list-disc list-inside",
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
      "caption": "粵語入聲字（-p/-t/-k）派調：舌尖平伸抵下齒背",
      "items": [
        "<strong>規律</strong>：普通話無 -p/-t/-k 急促收尾，全部變為開音節。",
        "<strong>例字</strong>：一 yī、十 shí、百 bǎi、六 liù。"
      ],
      "tip": "讀入聲字唔好突然煞停喉嚨，要順滑讀出完整元音。",
      "syllables": [
        {
          "label": "yī 一",
          "speak": "一",
          "audio": ""
        },
        {
          "label": "shí 十",
          "speak": "十",
          "audio": ""
        },
        {
          "label": "liù 六",
          "speak": "六",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "第四聲強化",
      "pinyin": "Xiànzài qù shàngkè.",
      "hanzi": "現在去上課。",
      "note": "重點：四個字全為第四聲，感受果斷下降的節奏。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "入聲字練習",
      "pinyin": "Yī bǎi liù shí bā.",
      "hanzi": "一百六十八。",
      "note": "重點：四個字在粵語全為入聲，普通話分別派入 1、3、4、2、1 聲。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Zuótiān zuò wán le.",
      "hanzi": "昨天做完了。",
      "note": "重點：分清「昨 zuó（2聲）」與「做 zuò（4聲）」。",
      "audio": ""
    }
  ]
};
