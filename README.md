# Chinese365｜港人普通話拼音與發音矯正課程

## 1. 檔案結構
```text
chinese365/
├── index.html          # 主頁殼層（負責介面渲染、錄音對比與音訊播放）
├── lessons/
│   ├── manifest.js     # 課程清單索引
│   └── day10.js        # 第 10 課資料（平舌 vs 翹舌）
└── README.md           # 部署與擴充說明
```

## 2. 上傳至 GitHub 並同步 Cloudflare Pages
1. 在 GitHub 建立一個新的 Repository（例如 `chinese365`）。
2. 將 `index.html`、`lessons/` 資料夾及 `README.md` 上傳到該 Repository 的 `main` 分支根目錄。
3. 登入 **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。
4. 選擇你的 `chinese365` Repository，設定如下：
   - **Framework preset**：`None`
   - **Build command**：留空（純靜態網頁，無需建置）
   - **Build output directory**：`/`（或留空，代表根目錄）
5. 點擊 **Save and Deploy**。之後每次更新 GitHub，Cloudflare Pages 都會自動同步上線（HTTPS 環境下瀏覽器麥克風錄音即可正常運作）。

## 3. 如何加入 AI 標準發音與擴充新課程
- **配入 AI 標準音訊**：打開 `lessons/day10.js`，在每個項目的 `audio: ''` 填入音訊檔相對路徑（例如 `'audio/day10/zhi.mp3'`）或 Base64 Data URI（`'data:audio/mpeg;base64,...'`）。留空時系統會自動使用瀏覽器語音（`zh-CN`）作備用。
- **新增課堂**：將新的 `day1.js`、`day2.js` 等放入 `lessons/`，並在 `lessons/manifest.js` 的 `window.CHINESE365_MANIFEST` 陣列加上對應項目即可。
