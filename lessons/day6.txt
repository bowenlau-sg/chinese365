// Day 6：單韻母 i / u / ü 與 y / w 規則
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day6'] = {
  "badge": "D6",
  "title": "單韻母 i / u / ü 與 y / w 規則",
  "tag": "單韻母",
  "subtitle": "Day 6 互動矯正課・攻克撮口呼 ü 雙唇嘟圓動作，分清 i 與 ü",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "yú",
        "text": "魚（金魚）",
        "type": "撮口呼 ü",
        "speakWord": "魚",
        "speakPhrase": "金魚",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "wú",
        "text": "無（無法）",
        "type": "合口呼 u",
        "speakWord": "無",
        "speakPhrase": "無法",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「魚 yú」實際韻母係 ü（省寫兩點），雙唇要嘟圓向前。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "nǚ",
        "text": "女（女兒）",
        "type": "撮口呼 ü",
        "speakWord": "女",
        "speakPhrase": "女兒",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "nǔ",
        "text": "努（努力）",
        "type": "合口呼 u",
        "speakWord": "努",
        "speakPhrase": "努力",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「女 nǚ」先做好發 i 嘅舌位，再將嘴唇嘟圓。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "lǜ",
        "text": "綠（綠色）",
        "type": "撮口呼 ü",
        "speakWord": "綠",
        "speakPhrase": "綠色",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "lù",
        "text": "路（馬路）",
        "type": "合口呼 u",
        "speakWord": "路",
        "speakPhrase": "馬路",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "留意鍵盤輸入法打「綠」要打 lv，就係因為佢係 ü 韻母！"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "yì",
        "text": "易（容易）",
        "type": "齊齒呼 i",
        "speakWord": "易",
        "speakPhrase": "容易",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "yù",
        "text": "玉（玉石）",
        "type": "撮口呼 ü",
        "speakWord": "玉",
        "speakPhrase": "玉石",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「易 yì」嘴唇扁平；「玉 yù」嘴唇嘟圓。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "齊齒呼 i",
      "title": "單韻母 i（舌尖前高元音）",
      "badge": "嘴角拉平",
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
      "caption": "單韻母 i（舌尖前高元音）：舌面前部貼硬顎 (j/q/x)",
      "items": [
        "<strong>口型</strong>：雙唇呈扁平狀，嘴角向兩側拉開，舌面升近硬顎。",
        "<strong>零聲母寫法</strong>：單獨成音節寫作 yi。"
      ],
      "tip": "發 i 音時牙齒幾乎合埋但唔咬實，音色清亮。",
      "syllables": [
        {
          "label": "yī 一",
          "speak": "一",
          "audio": ""
        },
        {
          "label": "yì 易",
          "speak": "易",
          "audio": ""
        },
        {
          "label": "mǐ 米",
          "speak": "米",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "撮口呼 ü",
      "title": "單韻母 ü（前高圓唇元音）",
      "badge": "嘟圓小孔",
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
      "caption": "單韻母 ü（前高圓唇元音）：雙唇嘟圓收細 (ü / u)",
      "items": [
        "<strong>必勝口訣</strong>：先講「衣 (i)」，舌頭唔好郁，將雙唇嘟成小圓孔！",
        "<strong>拼寫規則</strong>：遇見 y、j、q、x 會省寫上面兩點。"
      ],
      "tip": "香港人好易把「去 qù」「魚 yú」讀成 u 或英語 oo，一定要靠「i + 圓唇」矯正。",
      "syllables": [
        {
          "label": "yú 魚",
          "speak": "魚",
          "audio": ""
        },
        {
          "label": "nǚ 女",
          "speak": "女",
          "audio": ""
        },
        {
          "label": "lǜ 綠",
          "speak": "綠",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "i/ü 對比",
      "pinyin": "Lǜ yīfu.",
      "hanzi": "綠衣服。",
      "note": "重點：「綠 lǜ」嘴唇嘟圓，「衣 yī」立刻拉平嘴角。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Nǚér hěn nǔlì.",
      "hanzi": "女兒很努力。",
      "note": "重點：對比「女 nǚ」與「努 nǔ」。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Yǔyī hé yǔsǎn.",
      "hanzi": "雨衣和雨傘。",
      "note": "重點：「雨 yǔ」是 ü 音，雙唇保持圓定。",
      "audio": ""
    }
  ]
};
