// Day 21：第三週總複習與前後鼻音盲測
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day21'] = {
  "badge": "D21",
  "title": "第三週總複習與前後鼻音盲測",
  "tag": "週複習",
  "subtitle": "Day 21 互動矯正課・高強度排查 in/ing、en/eng、an/ang 聽辨與雙字詞混讀",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "míng",
        "text": "明（明天）",
        "type": "後鼻音 -ng",
        "speakWord": "明",
        "speakPhrase": "明天",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "mín",
        "text": "民（人民）",
        "type": "前鼻音 -n",
        "speakWord": "民",
        "speakPhrase": "人民",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「明 míng」舌根後縮；「民 mín」舌尖頂前。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "shēng",
        "text": "生（生活）",
        "type": "後鼻音 -ng",
        "speakWord": "生",
        "speakPhrase": "生活",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shēn",
        "text": "身（身體）",
        "type": "前鼻音 -n",
        "speakWord": "身",
        "speakPhrase": "身體",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "兩者聲母都係捲舌 sh，分別全在於 -ng vs -n。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "guān",
        "text": "關（關心）",
        "type": "前鼻音 -n",
        "speakWord": "關",
        "speakPhrase": "關心",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "guāng",
        "text": "光（陽光）",
        "type": "後鼻音 -ng",
        "speakWord": "光",
        "speakPhrase": "陽光",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「關 guān」收尾舌尖向前；「光 guāng」收尾口型較開闊。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "yíng",
        "text": "贏（贏了）",
        "type": "後鼻音 -ng",
        "speakWord": "贏",
        "speakPhrase": "贏了",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "yín",
        "text": "銀（銀行）",
        "type": "前鼻音 -n",
        "speakWord": "銀",
        "speakPhrase": "銀行",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「贏 yíng」舌根後縮；「銀 yín」舌尖頂上齒齦。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "前鼻音檢核",
      "title": "前鼻音總檢核：-n 收尾",
      "badge": "舌尖頂齒齦",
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
      "caption": "前鼻音總檢核：-n 收尾：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>必檢字例</strong>：民 mín、身 shēn、關 guān、銀 yín。",
        "<strong>口型檢查</strong>：讀完嘴巴微合，舌尖頂住上牙肉。"
      ],
      "tip": "配合「粵語 -m 尾轉 -n」規律，可輕鬆記住一大批字。",
      "syllables": [
        {
          "label": "mín 民",
          "speak": "民",
          "audio": ""
        },
        {
          "label": "shēn 身",
          "speak": "身",
          "audio": ""
        },
        {
          "label": "yín 銀",
          "speak": "銀",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "後鼻音檢核",
      "title": "後鼻音總檢核：-ng 收尾",
      "badge": "舌根抵軟顎",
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
      "caption": "後鼻音總檢核：-ng 收尾：舌根後縮抵軟顎 (-ng)",
      "items": [
        "<strong>必檢字例</strong>：明 míng、生 shēng、光 guāng、贏 yíng。",
        "<strong>口型檢查</strong>：舌尖放鬆向下，喉頭後部發力共鳴。"
      ],
      "tip": "留意「生活 shēnghuó」同「身體 shēntǐ」，係最常混讀嘅一對詞。",
      "syllables": [
        {
          "label": "míng 明",
          "speak": "明",
          "audio": ""
        },
        {
          "label": "shēng 生",
          "speak": "生",
          "audio": ""
        },
        {
          "label": "yíng 贏",
          "speak": "贏",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "前後混讀",
      "pinyin": "Míngtiān qù yínháng.",
      "hanzi": "明天去銀行。",
      "note": "重點：「明 míng（-ng）」「銀 yín（-n）」「行 háng（-ng）」。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "高難度對比",
      "pinyin": "Shēntǐ jiànkāng, shēnghuó kāixīn.",
      "hanzi": "身體健康，生活開心。",
      "note": "重點：「身 shēn（-n）」「健 jiàn（-n）」「康 kāng（-ng）」「生 shēng（-ng）」「心 xīn（-n）」。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Guānxīn yángguāng.",
      "hanzi": "關心陽光。",
      "note": "重點：區分「關 guān」與「光 guāng」。",
      "audio": ""
    }
  ]
};
