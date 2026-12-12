// Day 29：純拼音文本盲測朗讀
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day29'] = {
  "badge": "D29",
  "title": "純拼音文本盲測朗讀",
  "tag": "純拼音盲讀",
  "subtitle": "Day 29 互動矯正課・脫離漢字提示，直接看拼音解碼聲調與難點音節",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "zhīshi",
        "text": "知識（zhīshi）",
        "type": "翹舌 + 輕聲",
        "speakWord": "知識",
        "speakPhrase": "學習新知識",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zīshì",
        "text": "姿勢（zīshì）",
        "type": "平舌 + 四聲",
        "speakWord": "姿勢",
        "speakPhrase": "標準的姿勢",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "看拼音時先看聲母有無 h（翹舌），再看聲調符號。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "jìxù",
        "text": "繼續（jìxù）",
        "type": "舌面音 x + ü",
        "speakWord": "繼續",
        "speakPhrase": "繼續努力",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "jìshù",
        "text": "技術（jìshù）",
        "type": "翹舌 sh + u",
        "speakWord": "技術",
        "speakPhrase": "先進技術",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "見到 xu 要條件反射嘟圓嘴唇讀 ü！"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "rèqíng",
        "text": "熱情（rèqíng）",
        "type": "翹舌 r + 後鼻音 ing",
        "speakWord": "熱情",
        "speakPhrase": "非常熱情",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "yèjǐng",
        "text": "夜景（yèjǐng）",
        "type": "零聲母 y + 三聲",
        "speakWord": "夜景",
        "speakPhrase": "美麗夜景",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「熱情 rèqíng」注意 r 音捲舌震動及 qíng 後鼻音。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "chénggōng",
        "text": "成功（chénggōng）",
        "type": "雙後鼻音 -ng",
        "speakWord": "成功",
        "speakPhrase": "一定成功",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "chénggòng",
        "text": "進貢（誤調對比）",
        "type": "四聲對比",
        "speakWord": "進貢",
        "speakPhrase": "朝廷進貢",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "兩個音節都係後鼻音，分別係二聲同四聲/一聲。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "拼音解碼步驟",
      "title": "看拼音三步快速反應法",
      "badge": "聲母 → 韻母 → 聲調",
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
      "caption": "看拼音三步快速反應法：舌面前部貼硬顎 (j/q/x)",
      "items": [
        "<strong>第一步睇聲母</strong>：有無 h（zh/ch/sh）？是否 j/q/x？",
        "<strong>第二步睇韻尾</strong>：前鼻 -n 定後鼻 -ng？u 定 ü？",
        "<strong>第三步定調值</strong>：一高二揚三低四降。"
      ],
      "tip": "遮住漢字純看拼音讀一次，係檢驗你係咪真係學識拼音嘅最好方法。",
      "syllables": [
        {
          "label": "zhīshi 知識",
          "speak": "知識",
          "audio": ""
        },
        {
          "label": "jìxù 繼續",
          "speak": "繼續",
          "audio": ""
        },
        {
          "label": "rèqíng 熱情",
          "speak": "熱情",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "易混拼音警報",
      "title": "拼音拼寫五大視覺陷阱",
      "badge": "見字警覺",
      "badgeClass": "bg-rose-100 text-rose-800",
      "cardClass": "rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5",
      "titleClass": "font-bold text-rose-900 text-base",
      "listClass": "text-sm text-rose-900 space-y-1.5 list-disc list-inside",
      "tonguePath": "M 105 63 Q 115 88, 165 96 Q 225 108, 240 185 L 95 185 Q 88 120, 105 63 Z",
      "contactDot": {
        "cx": 106,
        "cy": 61,
        "fill": "#e11d48"
      },
      "contactLabel": {
        "x": 118,
        "y": 74,
        "text": "舌尖上捲抵硬顎前部",
        "fill": "#be123c"
      },
      "palateOpacity": 0.85,
      "lipRound": false,
      "caption": "拼音拼寫五大視覺陷阱：舌尖上捲抵硬顎前部",
      "items": [
        "<strong>陷阱 1</strong>：ju/qu/xu/yu 全部讀 ü。",
        "<strong>陷阱 2</strong>：ui=uei、iu=iou、un=uen。",
        "<strong>陷阱 3</strong>：zhi/chi/shi/ri/zi/ci/si 嘅 i 唔讀衣。"
      ],
      "tip": "見到呢幾組拼寫，大腦要自動響起警號！",
      "syllables": [
        {
          "label": "qù 去",
          "speak": "去",
          "audio": ""
        },
        {
          "label": "liù 六",
          "speak": "六",
          "audio": ""
        },
        {
          "label": "zhī 知",
          "speak": "知",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "純拼音挑戰 1",
      "pinyin": "Wǒmen yào jìxù xuéxí xīn zhīshi.",
      "hanzi": "Wǒmen yào jìxù xuéxí xīn zhīshi.（我們要繼續學習新知識）",
      "note": "重點：先只睇拼音讀出整句，再對照標準音。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "純拼音挑戰 2",
      "pinyin": "Zhège chéngshì de rén fēicháng rèqíng.",
      "hanzi": "Zhège chéngshì de rén fēicháng rèqíng.（這個城市的人非常熱情）",
      "note": "重點：檢查 chéngshì 雙翹舌、rén 前鼻音、rèqíng 捲舌。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "純拼音挑戰 3",
      "pinyin": "Xīwàng nǐ měitiān dōu kāixīn shùnlì.",
      "hanzi": "Xīwàng nǐ měitiān dōu kāixīn shùnlì.（希望你每天都開心順利）",
      "note": "重點：對比 shùn（前鼻音）與 shùnlì（順暢）。",
      "audio": ""
    }
  ]
};
