// Day 9：舌尖前平舌音 z / c / s
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day9'] = {
  "badge": "D9",
  "title": "舌尖前平舌音 z / c / s",
  "tag": "平舌音",
  "subtitle": "Day 9 互動矯正課・定位標準平舌舌位，避免咬舌或過度用力",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zǎo",
        "text": "早（早上）",
        "type": "不送氣平舌 z",
        "speakWord": "早",
        "speakPhrase": "早上",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "cǎo",
        "text": "草（青草）",
        "type": "送氣平舌 c",
        "speakWord": "草",
        "speakPhrase": "青草",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "z 同 c 舌位完全一樣（舌尖抵下齒背），但 c 要噴出強氣流。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "sī",
        "text": "思（思考）",
        "type": "平舌擦音 s",
        "speakWord": "思",
        "speakPhrase": "思考",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "cī",
        "text": "疵（瑕疵）",
        "type": "送氣平舌 c",
        "speakWord": "疵",
        "speakPhrase": "瑕疵",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "s 係持續摩擦送氣；c 係先塞住再瞬間噴氣。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zì",
        "text": "字（漢字）",
        "type": "不送氣平舌 z",
        "speakWord": "字",
        "speakPhrase": "漢字",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "cì",
        "text": "次（一次）",
        "type": "送氣平舌 c",
        "speakWord": "次",
        "speakPhrase": "一次",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "分清「寫字 zì」同「一次 cì」的送氣差別。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "zān",
        "text": "簪（髮簪）",
        "type": "平舌 z",
        "speakWord": "簪",
        "speakPhrase": "髮簪",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "sān",
        "text": "三（三個）",
        "type": "平舌 s",
        "speakWord": "三",
        "speakPhrase": "三個",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「三 sān」持續平穩送氣，後面緊接前鼻音 -n。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "塞擦音 z / c",
      "title": "舌尖前塞擦音：z 與 c",
      "badge": "抵下齒背",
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
      "caption": "舌尖前塞擦音：z 與 c：舌尖平伸抵下齒背",
      "items": [
        "<strong>z</strong>：舌尖輕抵下齒背或上齒背，氣流微弱擠出。",
        "<strong>c</strong>：同位置，但氣流強力爆出。"
      ],
      "tip": "注意唔好把舌尖伸出牙齒之間（唔好咬舌，否則似英文 th）。",
      "syllables": [
        {
          "label": "zǎo 早",
          "speak": "早",
          "audio": ""
        },
        {
          "label": "cǎo 草",
          "speak": "草",
          "audio": ""
        },
        {
          "label": "zì 字",
          "speak": "字",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "擦音 s",
      "title": "舌尖前擦音：s",
      "badge": "窄縫持續吹氣",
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
      "caption": "舌尖前擦音：s：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>s</strong>：舌尖接近齒背留一條細縫，氣流持續平穩摩擦而出。",
        "<strong>拼寫提醒</strong>：zi/ci/si 的 i 係舌尖元音，唔好讀成衣。"
      ],
      "tip": "粵語「思」嘅聲母好接近普通話 s，但普通話讀「四 sì」時 i 唔係真「衣」音。",
      "syllables": [
        {
          "label": "sī 思",
          "speak": "思",
          "audio": ""
        },
        {
          "label": "sì 四",
          "speak": "四",
          "audio": ""
        },
        {
          "label": "sān 三",
          "speak": "三",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "平舌專練",
      "pinyin": "Zǎoshang cǎodì sànbù.",
      "hanzi": "早上草地散步。",
      "note": "重點：三個平舌聲母 z、c、s 依次出現。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Sāncì xiě zì.",
      "hanzi": "三次寫字。",
      "note": "重點：注意 s、c、z 舌尖保持放平。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Zìsī de rén.",
      "hanzi": "自私的人。",
      "note": "重點：「自 zì」不送氣，「私 sī」平穩擦音。",
      "audio": ""
    }
  ]
};
