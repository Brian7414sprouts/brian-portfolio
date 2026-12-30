# BRIAN｜互動式個人作品集

我做雲端工程，也寫程式、拍照。這個網站把工作案例、學校專題和攝影放在一起。訪客可以先看作品，再從案例了解我怎麼做；只想看履歷，也能從首頁直接下載 PDF。

- **課程**：2026 多媒體網頁設計｜賽道 B：互動式個人作品集
- **正式站**：部署後填入該倉庫 Settings → Pages 顯示的公開網址。不要把 localhost 當成交件網址。
- **本文件**：[系統拓撲](#系統拓撲) · [本機與部署](#本機與部署) · [常見排錯](#常見排錯-faq) · [期末查驗](docs/FINAL-DEMO.md) · [期中提案對照](docs/PROPOSAL-MAP.md)

## 緣起：期中提案如何落到網站

期中提案想解決的不是履歷版面，而是履歷太短，很難說明一件作品是怎麼完成的。我把首頁設計成兩條路：想知道我做過什麼，就從作品展間或履歷時序進入；只需要履歷，就直接下載。作品頁再用文字、原型畫面或照片補上證據。老師建議補雙端配置，所以另用 1440px 與 390px 說明首頁欄寬、區段與手機重排；上線後以瀏覽器實際查驗。

## 作品與操作

| 區塊 | 在網站上做什麼 |
|---|---|
| 首頁 | 「查看作品」進展間，「下載履歷 PDF」取用履歷 |
| 個人作品 | Jobli 團隊畢業專題、BRIAN 互動式個人作品集 |
| 工作實績 | 雲端遷移、雲原生中台、AI 服務導入。以去識別化內容和明示的模擬配圖呈現 |
| 生活作品 | 上高地遊記、Fujifilm XF90mm 攝影紀錄 |
| 作品展間 | 切換分類或輸入關鍵字，從卡片打開完整案例 |
| 履歷時序 | 從經歷節點前往對應作品。用同一個作品網址，不另外複製內容 |
| 技術分享 | Jobli 導讀開合是動效示範。展示前驗證鍵盤及減少動態，截圖不代表互動通過 |

Jobli 的 Flask、模型與履歷處理屬於獨立的團隊專題。作品集只展示案例、原型截圖和架構，不收履歷、不呼叫 Jobli 後端、不查即時職缺，也不寄信。

## 系統拓撲

```mermaid
flowchart LR
    A[本機原始碼與公開素材] --> B[GitHub 倉庫：原始碼與 README]
    B --> C[GitHub Actions Linux runner]
    C --> D[npm ci]
    D --> E[Vite 建置及文章生成]
    E --> F[check-dist 檢核]
    F --> G[dist 靜態部署產物]
    G --> H[GitHub Pages HTTPS]
    H --> I[訪客瀏覽器]
    I --> J[Vue Router：作品展間與案例]
    H --> K[純 HTML 文章與履歷 PDF]
```

```mermaid
flowchart LR
    A[index.js：分類、slug、標題及圖片設定] --> D[內容載入]
    B[article.json：章節正文] --> D
    C[各篇 images 及 public 靜態素材] --> D
    D --> E[Vue：展間、文章、時序連結]
    D --> F[建置：純 HTML 閱讀版]
```

本機修改原始碼；GitHub 倉庫保留原始碼與說明；Pages 接收建置後的 `dist`。這三個位置不是同一份資料夾，正式站不會讀你電腦的 `src/`。

## 專案結構與程式主幹

```text
.github/workflows/             # GitHub Pages workflow，沿用已設定的發布流程
README.md                     # GitHub 倉庫首頁
src/
  main.js                     # Vue 入口及路由設定
  data/content.js             # 作品／技術文章資料載入
  data/site.js                # 站內路徑及公開聯絡設定
  views/Article.vue           # 共用文章版型
  views/Projects.vue          # 展間
  views/Lab.vue               # 技術分享列表
  content/projects/<group>/<slug>/
    index.js                  # 卡片資料、cover、evidence
    article.json              # 文章章節
    images/                   # 各篇配圖
public/                       # 首頁照片、履歷等可公開素材
scripts/content.mjs           # 內容驗證
scripts/check-dist.mjs        # 建置結果驗證
vite.config.js                # 保留目前有效的 base、插件及設定
```

下列是結構節錄，用來解釋資料怎麼進畫面，**不是要以這段覆蓋現有程式**：

```js
// 一篇作品可用 /projects/:group/:slug 表示；網址上的 # 由 hash 路由處理。
const entry = computed(() => route.params.group
  ? projects.find(p => p.group === route.params.group && p.slug === route.params.slug)
  : topics.find(p => p.slug === route.params.slug))
```

```js
// 各篇 index.js 的圖片欄位，尺寸應是實際圖檔寬高。
cover: { file: 'cover-1.webp', alt: '作品展間封面', width: 1200, height: 750 }
```

`cover` 給展間卡片；內頁圖由 `evidence` 依序呈現。圖片檔名只填 `file`，不加 `./images/`。`article.json` 每段使用 `title` 與 `text`。調整某篇文案不用改共用版型或 `slug`。

## 本機與部署

先以專案 `.nvmrc` 或現行 workflow 為 Node 版本依據。以下從有 `package.json` 的根目錄執行，**前一步成功才做下一步**。

```powershell
node -v
npm.cmd ci
npm.cmd run dev
```

開終端機的 Local 網址看原始碼版本，通常為 5173。驗收正式版時先停止 dev，依序執行：

```powershell
npm.cmd run build
node scripts/check-dist.mjs
npm.cmd run preview
```

Preview 通常是 4173，只讀 `dist`。正式發布由 GitHub Actions 在指定分支重新建置，再把 `dist` 部署到 GitHub Pages。還原方式是在 Git 建立回復提交，不能靠更換本機資料夾或重整正式網址。完整步驟見[部署手冊](docs/DEPLOY.md)。

## 尺寸配置與驗收

桌機以 1440px 視窗和最大 1200px 內容區為配置基準；首屏左右分欄，三個分類入口並排。手機以 390px 為基準，左右各 20px，內容區 350px，順序是文字、操作按鈕、照片、分類卡片。其餘量測以 DevTools 為準，不從截圖檔名推論視窗寬度。

按[驗收表](docs/ACCEPTANCE.md)記下實際網址、部署提交、兩端操作、鍵盤與 reduced motion 結果。提案的受測人數、轉換率及 Lighthouse 目標不是實測成果。400px 截圖仍標 400px；老師要求的 390px／1440px 欄寬與重排以配置圖交代。

## 常見排錯 FAQ

| 症狀 | 先確認什麼 |
|---|---|
| 本機存了檔，4173 還是舊的 | 4173 是 `preview`，先用 `dev` 確認來源，再重新 `build`；不要為了重整先刪 `dist` |
| `Missing image or invalid dimensions/alt` | 依錯誤完整路徑核對檔名及大小寫、`images/`、非空 `alt`、正整數 `width`／`height`。例如 `life/japan/images/cover-2.webp`，有檔也可能少寬高 |
| Windows 正常，Actions 找不到圖 | Linux 區分大小寫，核對 `cover-2.webp` 等名稱與是否已提交。不要只檢查本機有檔 |
| Pages 空白或 JS/CSS 404 | F12 Network 先看缺失資源實際 URL；核對 Pages 路徑與 Vite `base`。專案站是 `/倉庫名/`，帳號根站通常是 `/` |
| Actions 綠燈，網站還是舊的 | 確認 `deploy` 而非只有 `build` 成功，對照 commit SHA 和 Settings → Pages 的真正網址，再開無痕視窗 |
| 首頁還顯示 B. | 確認 `public/portrait.webp` 在建置前已提交，再重新建置。作品頁的 `cover-*.webp` 不會替換首頁照片 |
| 履歷或聯絡按鈕不見 | 履歷檢查 `public/files/` 實際檔名、是否入版和線上下載；聯絡使用已同意公開的 `VITE_CONTACT_EMAIL`，若透過 Actions 建置要傳給 build，不把本機 `.env.local` 提交 |
| `npm ci` 失敗 | 先看第一個錯誤，核對 Node 與 lockfile。若私有 registry 或帳密不應出現在公開倉庫，先修依賴來源，不要上傳憑證 |

## 素材與公開範圍

Jobli 圖片來自團隊原型，公開前確認團隊同意；個人照片與攝影使用有權公開的素材。公司案例不公開原始日誌、環境拓樸、帳號或內部連結；模擬圖不冒充正式部署。工作案例若採用生成配圖，在圖說或來源保留：Visual in this file was generated with Microsoft Copilot.

## 參考

- [Vite：部署靜態網站](https://vite.dev/guide/static-deploy)
- [GitHub Pages：設定發布來源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [GitHub Pages：自訂工作流程](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
