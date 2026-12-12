// Day 12：舌面音 j / q / x 與 ü 省寫規則
// 題目盲聽播 `audioWord`/`speakWord`，作答後對比播 `audioPhrase`/`speakPhrase`
window.CHINESE365_LESSONS['day12'] = {
  "badge": "D12",
  "title": "舌面音 j / q / x 與 ü 省寫規則",
  "tag": "舌面音",
  "subtitle": "Day 12 互動矯正課・徹底記牢 ju/qu/xu 讀 ü 而非 u，區分舌面音與翹舌音",
  "quizQuestions": [
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "jū",
        "text": "居（居住）",
        "type": "舌面音 j + ü",
        "speakWord": "居",
        "speakPhrase": "居住",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "zhū",
        "text": "豬（小豬）",
        "type": "翹舌音 zh + u",
        "speakWord": "豬",
        "speakPhrase": "小豬",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「居 jū」舌面貼硬顎、嘴唇嘟圓（ü 音）；「豬 zhū」舌尖捲起。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "qù",
        "text": "去（出去）",
        "type": "舌面音 q + ü",
        "speakWord": "去",
        "speakPhrase": "出去",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "chù",
        "text": "處（處理）",
        "type": "翹舌音 ch + u",
        "speakWord": "處",
        "speakPhrase": "處理",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "好多香港人將「去 qù」讀錯成 u 韻母，記住 q 見到 u 一定係 ü！"
    },
    {
      "targetSide": "A",
      "optA": {
        "pinyin": "xū",
        "text": "需（需要）",
        "type": "舌面音 x + ü",
        "speakWord": "需",
        "speakPhrase": "需要",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "shū",
        "text": "書（看書）",
        "type": "翹舌音 sh + u",
        "speakWord": "書",
        "speakPhrase": "看書",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「需 xū」嘴唇嘟圓發 ü；「書 shū」舌尖捲起發 u。"
    },
    {
      "targetSide": "B",
      "optA": {
        "pinyin": "quán",
        "text": "全（全部）",
        "type": "舌面音 q + üan",
        "speakWord": "全",
        "speakPhrase": "全部",
        "audioWord": "",
        "audioPhrase": ""
      },
      "optB": {
        "pinyin": "chuán",
        "text": "船（小船）",
        "type": "翹舌音 ch + uan",
        "speakWord": "船",
        "speakPhrase": "小船",
        "audioWord": "",
        "audioPhrase": ""
      },
      "explain": "「全 quán」係撮口呼 üan；「船 chuán」係合口呼 uan。"
    }
  ],
  "mouthGuide": {
    "flat": {
      "btnLabel": "舌面音 j/q/x",
      "title": "舌面音：j / q / x（配 i 或 ü）",
      "badge": "舌面貼硬顎",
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
      "caption": "舌面音：j / q / x（配 i 或 ü）：舌面前部貼硬顎 (j/q/x)",
      "items": [
        "<strong>發音部位</strong>：舌尖放低抵下齒背，用舌面前部貼住硬顎發音。",
        "<strong>省寫鐵則</strong>：j/q/x 永遠唔會配 u，見 u 必讀 ü！"
      ],
      "tip": "講「去 qù」時，先諗「衣」加圓唇，絕對唔會讀歪去英語 cu。",
      "syllables": [
        {
          "label": "jū 居",
          "speak": "居",
          "audio": ""
        },
        {
          "label": "qù 去",
          "speak": "去",
          "audio": ""
        },
        {
          "label": "xū 需",
          "speak": "需",
          "audio": ""
        }
      ]
    },
    "retro": {
      "btnLabel": "翹舌 zh/ch/sh",
      "title": "對比：翹舌音配 u",
      "badge": "舌尖捲起",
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
      "caption": "對比：翹舌音配 u：舌尖上捲抵硬顎前部",
      "items": [
        "<strong>發音部位</strong>：舌尖向上捲起，後面配真嘅合口呼 u。",
        "<strong>例字</strong>：豬 zhū、出 chū、書 shū。"
      ],
      "tip": "「出去 chūqù」一個詞已經包含兩組對比：chū（捲舌 u）接 qù（舌面 ü）。",
      "syllables": [
        {
          "label": "zhū 豬",
          "speak": "豬",
          "audio": ""
        },
        {
          "label": "chū 出",
          "speak": "出",
          "audio": ""
        },
        {
          "label": "shū 書",
          "speak": "書",
          "audio": ""
        }
      ]
    }
  },
  "practicePhrases": [
    {
      "id": "p1",
      "tag": "黃金詞組",
      "pinyin": "Wǒ yào chūqù mǎishū.",
      "hanzi": "我要出去買書。",
      "note": "重點：「出 chū」捲舌配 u，「去 qù」舌面配 ü。",
      "audio": ""
    },
    {
      "id": "p2",
      "tag": "詞組練習",
      "pinyin": "Xūyào quánbù xuéhuì.",
      "hanzi": "需要全部學會。",
      "note": "重點：「需 xū、全 quán、學 xué」全為 ü 系列。",
      "audio": ""
    },
    {
      "id": "p3",
      "tag": "詞組練習",
      "pinyin": "Jūzhù zài zhèlǐ.",
      "hanzi": "居住在這裡。",
      "note": "重點：對比「居 jū」與「住 zhù」。",
      "audio": ""
    }
  ]
};
