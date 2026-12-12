# Chinese365｜30 日港人普通話拼音與發音矯正 Dashboard

## 1. 檔案結構
```text
chinese365/
├── index.html          # 30 日 Dashboard + 互動課堂播放器
├── lessons/
│   ├── manifest.js     # 30 日課程清單索引
│   └── day1.js ~ day30.js  # 第 1 至 30 課完整資料
└── README.md           # 部署與 AI 音訊擴充說明
```

## 2. 上傳至 GitHub 並同步 Cloudflare Pages
1. 在 GitHub 建立一個新的 Repository（例如 `chinese365`）。
2. 將 `index.html`、`lessons/` 資料夾及 `README.md` 上傳到該 Repository 的 `main` 分支根目錄。
3. 登入 **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
4. 選擇你的 `chinese365` Repository，設定如下：
   - **Framework preset**：`None`
   - **Build command**：留空（純靜態網頁，無需建置）
   - **Build output directory**：`/`（或留空，代表根目錄）
5. 點擊 **Save and Deploy**。每次更新 GitHub，Cloudflare Pages 會自動同步上線（HTTPS 環境下瀏覽器錄音即可正常運作）。

## 3. 核心功能與 AI 音訊接入說明
- **聽辨盲測（單字出題 → 詞語對比）**：播放題目時僅讀出 `speakWord` / `audioWord` 單字發音；作答後才可點擊播放 `speakPhrase` / `audioPhrase` 完整詞語。
- **口型與舌位動畫**：採用輕量動態 SVG 示範舌尖及唇形由放鬆位移動至發音目標位，零外部 GIF/影片檔案，載入極快。
- **AI 標準發音接口**：在 `lessons/day<N>.js` 的 `audioWord`、`audioPhrase`、`audio` 欄位填入音訊路徑（如 `'audio/day10/zhi.mp3'`）或 Base64 Data URI 即可優先播放 AI 音訊；留空時自動使用瀏覽器普通話語音（`zh-CN`）作備用。
