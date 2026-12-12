// Day 2：第一聲（陰平）與第二聲（陽平）
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day2'] = {
  "badge": "D2",
  "title": "第一聲（陰平）與第二聲（陽平）",
  "tag": "聲調對比",
  "subtitle": "Day 2 互動矯正課・修正陰平不夠高平、陽平起音過高的港式偏差",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "tāng",
        "text": "湯（喝湯）",
        "type": "第一聲",
        "speakWord": "湯",
        "speakPhrase": "喝湯",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "táng",
        "text": "糖（白糖）",
        "type": "第二聲",
        "speakWord": "糖",
        "speakPhrase": "白糖",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「湯 tāng」高平拉直；「糖 táng」由中音向上揚起。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "fēi",
        "text": "飛（飛機）",
        "type": "第一聲",
        "speakWord": "飛",
        "speakPhrase": "飛機",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "féi",
        "text": "肥（肥胖）",
        "type": "第二聲",
        "speakWord": "肥",
        "speakPhrase": "肥胖",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「飛」保持高音唔好跌；「肥」由低向高滑升。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zhū",
        "text": "豬（小豬）",
        "type": "第一聲",
        "speakWord": "豬",
        "speakPhrase": "小豬",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zhú",
        "text": "竹（竹子）",
        "type": "第二聲",
        "speakWord": "竹",
        "speakPhrase": "竹子",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "粵語入聲「竹」轉入普通話第二聲，尾音要上揚。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "gē",
        "text": "哥（哥哥）",
        "type": "第一聲",
        "speakWord": "哥",
        "speakPhrase": "哥哥",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "gé",
        "text": "格（格式）",
        "type": "第二聲",
        "speakWord": "格",
        "speakPhrase": "格式",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「哥」平穩高音；「格」係陽平上升調。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "第一聲 55",
      "title": "陰平（55 高平調）",
      "badge": "高而平",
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
      "caption": "陰平（55 高平調）：舌尖平伸抵下齒背",
      "items": [
        "<strong>發音要領</strong>：起音即達最高舒適音域，保持水平唔好跌。",
        "<strong>常見字</strong>：高 gāo、天 tiān、書 shū。"
      ],
      "tip": "港式普通話常把陰平讀得偏低，試下起音刻意提高半度。",
      "syllables": [
        {
          "label": "tāng 湯",
          "speak": "湯",
          "audio": ""
        },
        {
          "label": "fēi 飛",
          "speak": "飛",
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
      "btnLabel": "第二聲 35",
      "title": "陽平（35 中升調）",
      "badge": "中起上揚",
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
      "caption": "陽平（35 中升調）：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>發音要領</strong>：從中音（3度）起步，明確向上滑到高音（5度）。",
        "<strong>常見字</strong>：來 lái、人 rén、十 shí。"
      ],
      "tip": "記住先沉少少再升上去，唔好一開始就用最高音。",
      "syllables": [
        {
          "label": "táng 糖",
          "speak": "糖",
          "audio": ""
        },
        {
          "label": "féi 肥",
          "speak": "肥",
          "audio": ""
        },
        {
          "label": "gé 格",
          "speak": "格",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "對比詞組",
      "pinyin": "Hē tāng bù chī táng.",
      "hanzi": "喝湯不吃糖。",
      "note": "重點：對比「湯 tāng（1聲）」與「糖 táng（2聲）」。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "日常短句",
      "pinyin": "Zhōngguó yínháng.",
      "hanzi": "中國銀行。",
      "note": "重點：「中」1聲，「國、銀、行」連續三個2聲上揚。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Fēijī hěn kuài.",
      "hanzi": "飛機很快。",
      "note": "重點：「飛 fēi」1聲平穩，「機 jī」同樣1聲。",
      "audio": ""
    }
  ]
};
