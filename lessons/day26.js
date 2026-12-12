// Day 26：句重音與普通話斷句節奏
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day26'] = {
  "badge": "D26",
  "title": "句重音與普通話斷句節奏",
  "tag": "停連與重音",
  "subtitle": "Day 26 互動矯正課・練習短句重音分佈與停連，擺脫每字平均用力的生硬感",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "míngtiān",
        "text": "明天（重讀時間）",
        "type": "重音在時間",
        "speakWord": "明天",
        "speakPhrase": "我明天去北京",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "Běijīng",
        "text": "北京（重讀地點）",
        "type": "重音在地點",
        "speakWord": "北京",
        "speakPhrase": "我去北京",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "普通話靠重音傳達焦點：重讀「明天」強調時間，重讀「北京」強調地點。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "zhēnde",
        "text": "真的（語氣強調）",
        "type": "重讀肯定",
        "speakWord": "真的",
        "speakPhrase": "是真的嗎",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "jiǎde",
        "text": "假的（語氣否定）",
        "type": "重讀否定",
        "speakWord": "假的",
        "speakPhrase": "這是假的",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "虛詞（的、了、嗎）要輕讀，實詞（動詞、核心名詞）先要加重。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "duìbuqǐ",
        "text": "對不起（中間輕聲）",
        "type": "中間字輕讀",
        "speakWord": "對不起",
        "speakPhrase": "真是對不起",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "méiguānxi",
        "text": "沒關係（尾字輕讀）",
        "type": "正常節奏",
        "speakWord": "沒關係",
        "speakPhrase": "真的沒關係",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「對不起」中間嘅「不」輕輕帶過，唔好三個字同等重量。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "shénme",
        "text": "什麼（輕聲詞尾）",
        "type": "尾字輕讀",
        "speakWord": "什麼",
        "speakPhrase": "你想說什麼",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zěnme",
        "text": "怎麼（輕聲詞尾）",
        "type": "尾字輕讀",
        "speakWord": "怎麼",
        "speakPhrase": "怎麼辦呢",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "疑問代詞「什麼、怎麼」尾音一律輕短。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "實詞重讀",
      "title": "句重音規律：重實輕虛",
      "badge": "突出關鍵詞",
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
      "caption": "句重音規律：重實輕虛：舌尖平伸抵下齒背",
      "items": [
        "<strong>重讀對象</strong>：句子中最想表達嘅新資訊、形容詞或動詞。",
        "<strong>語速對比</strong>：重讀字略慢而飽滿，輕讀字快而輕。"
      ],
      "tip": "香港人講普通話常逐個字讀得一樣重，試下每句揀 1–2 個重點詞語強調。",
      "syllables": [
        {
          "label": "míngtiān 明天",
          "speak": "明天",
          "audio": ""
        },
        {
          "label": "zhēnde 真的",
          "speak": "真的",
          "audio": ""
        },
        {
          "label": "fēicháng 非常",
          "speak": "非常",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "虛詞輕讀",
      "title": "停連與虛詞弱化",
      "badge": "結構助詞輕帶過",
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
      "caption": "停連與虛詞弱化：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>必須輕讀</strong>：的 de、地 de、得 de、了 le、著 zhe、過 guo。",
        "<strong>自然斷句</strong>：按意群（主語 / 謂語 / 賓語）停頓。"
      ],
      "tip": "把「的、了」讀得輕而模糊，整句節奏即刻流暢好多。",
      "syllables": [
        {
          "label": "hǎo de 好的",
          "speak": "好的",
          "audio": ""
        },
        {
          "label": "zǒu le 走了",
          "speak": "走了",
          "audio": ""
        },
        {
          "label": "shuō de hǎo 說得好",
          "speak": "說得好",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "重音練習",
      "pinyin": "Wǒ míngtiān yào qù Shànghǎi kāihuì.",
      "hanzi": "我明天要去上海開會。",
      "note": "重點：重讀「明天」與「上海」，「要、去」輕快帶過。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "禮貌節奏",
      "pinyin": "Duìbuqǐ, qǐngwèn xǐshǒujiān zài nǎr?",
      "hanzi": "對不起，請問洗手閒在哪兒？",
      "note": "重點：「對不起」中間輕讀，「哪兒」自然兒化。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "結構助詞",
      "pinyin": "Tā shuō de fēicháng qīngchu.",
      "hanzi": "他說得非常清楚。",
      "note": "重點：「得 de」輕短，「非常清楚」重讀，「楚」輕聲。",
      "audio": ""
    }
  ]
};
