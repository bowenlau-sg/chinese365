// Day 1：漢語拼音結構與四聲調值總覽
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day1'] = {
  "badge": "D1",
  "title": "漢語拼音結構與四聲調值總覽",
  "tag": "聲調基礎",
  "subtitle": "Day 1 互動矯正課・建立 55／35／214／51 五度調值概念，打破粵語聲調代換習慣",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "mā",
        "text": "媽（媽媽）",
        "type": "第一聲 55",
        "speakWord": "媽",
        "speakPhrase": "媽媽",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "mà",
        "text": "罵（責罵）",
        "type": "第四聲 51",
        "speakWord": "罵",
        "speakPhrase": "責罵",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "第一聲高平（55）穩定拉長；第四聲由最高點急降到最低（51）。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "shī",
        "text": "詩（詩歌）",
        "type": "第一聲 55",
        "speakWord": "詩",
        "speakPhrase": "詩歌",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shí",
        "text": "十（十點）",
        "type": "第二聲 35",
        "speakWord": "十",
        "speakPhrase": "十點",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「詩」係高平第一聲；「十」係由中音向上揚升嘅第二聲。"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "mǎ",
        "text": "馬（騎馬）",
        "type": "第三聲 214",
        "speakWord": "馬",
        "speakPhrase": "騎馬",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "má",
        "text": "麻（麻煩）",
        "type": "第二聲 35",
        "speakWord": "麻",
        "speakPhrase": "麻煩",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "第三聲要先降到最低再微升，起音比第二聲低好多。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "bā",
        "text": "八（八月）",
        "type": "第一聲 55",
        "speakWord": "八",
        "speakPhrase": "八月",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "bà",
        "text": "爸（爸爸）",
        "type": "第四聲 51",
        "speakWord": "爸",
        "speakPhrase": "爸爸",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「八」保持平直高音；「爸」果斷向下劈落去。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "高平/揚升 (1/2聲)",
      "title": "第一聲 (55) 與第二聲 (35)",
      "badge": "穩定氣流",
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
      "caption": "第一聲 (55) 與第二聲 (35)：舌尖平伸抵下齒背",
      "items": [
        "<strong>第一聲 55</strong>：起音高而平，好似唱歌拉長一個高音。",
        "<strong>第二聲 35</strong>：由中音快速向上挑，似廣東話問句尾音「吓？」。"
      ],
      "tip": "香港人讀第一聲常不夠高，讀第二聲起音太高導致上唔到去。",
      "syllables": [
        {
          "label": "mā 媽",
          "speak": "媽",
          "audio": ""
        },
        {
          "label": "má 麻",
          "speak": "麻",
          "audio": ""
        },
        {
          "label": "shī 詩",
          "speak": "詩",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "降調/急降 (3/4聲)",
      "title": "第三聲 (214) 與第四聲 (51)",
      "badge": "調谷與急降",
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
      "caption": "第三聲 (214) 與第四聲 (51)：收尾舌尖頂住上齒齦 (-n)",
      "items": [
        "<strong>第三聲 214</strong>：一定要壓低喉嚨落到最低點。",
        "<strong>第四聲 51</strong>：短促有力由最高點直劈落底。"
      ],
      "tip": "唔好將第三聲讀成粵語「第2聲」，亦唔好拖長第四聲。",
      "syllables": [
        {
          "label": "mǎ 馬",
          "speak": "馬",
          "audio": ""
        },
        {
          "label": "mà 罵",
          "speak": "罵",
          "audio": ""
        },
        {
          "label": "bà 爸",
          "speak": "爸",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "四聲串連",
      "pinyin": "Mā má mǎ mà.",
      "hanzi": "媽麻馬罵。",
      "note": "重點：感受四個聲調在同一音節上的高低變化。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "日常問候",
      "pinyin": "Nǐ hǎo ma?",
      "hanzi": "你好嗎？",
      "note": "重點：「你好」兩字三聲相連，前字變二聲 ní。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Shān hé měi lì.",
      "hanzi": "山河美麗。",
      "note": "重點：依次經歷 1、2、3、4 聲調值。",
      "audio": ""
    }
  ]
};
