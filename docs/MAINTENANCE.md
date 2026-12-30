# 內容維護與整合

1. **加一篇作品**：複製 `src/content/projects/life/japan/`。將資料夾名與 `index.js` 的 `slug` 改成同一個小寫英文連字號識別，`group` 為 `personal`、`work` 或 `life`。技術文章複製 `src/content/topics/vue-js/`，不加 `group`。不需新建 Vue 頁面。
2. **改文章**：`article.json` 每段 `{ "title": "小標題", "text": "內文" }`。兩段空行用 `\n\n`，不支援嵌入 HTML。工作案例用「問題、角色、架構、決策、驗證、反思」。若個人分工未確認，改成團隊層次，不自行聲稱。
3. **放圖**：在同一篇 `images/` 放授權 WebP，再用 `cover: { file: 'cover.webp', alt: '封面描述', width: 1200, height: 750 }` 設定。`evidence` 使用同樣結構陣列，可加 `caption`。實填像素；封面裁 16:10，證據圖原比例；非首屏延遲載入。自拍使用 `public/portrait.webp`，無檔時顯示 BRIAN 字標，建議 800×800。放入新肖像或 PDF 後重開 dev 伺服器、重建，再驗收。
4. **關於我、時序與履歷**：`src/data/site.js` 改職涯與學習摘要；`src/views/Profile.vue` 改自介，另更新 `public/files/brian-resume.pdf`。未設公開信箱就不顯示 mailto。生產環境若要改公開信箱，改 `VITE_CONTACT_EMAIL` 並重新部署。
5. **交件前**：`npm run build` → `node scripts/check-dist.mjs` → `npm run preview`。選一篇有橫圖、一篇有直圖，檢查 390px 和 1440px。用停用 JS 或 View Source 確認 `read/` 文章主文存在。

## 有自己的本機舊站時

此包是依文件重建的獨立版本，不是覆蓋補丁。保留現有 Git 倉庫和個人素材。若舊版需要保留原 CSS 或畫面，先在新分支只搬 `src/content/`；將註冊方法合併到舊的 `src/data/projects.js`，保留 `groups`、原 `projects` 欄位與 `sections`，依 `group/slug` 逐筆取代，不先刪除舊資料。圖片元件兼容 `img.url`（Vite import）與 `asset(img.src)`（舊 `public` 路徑）。先測 `japan`，再搬 Jobli、四件工作案例與技術三篇。`scripts/static.mjs` 跟本版 HTML、CSS 與 `SITE_BASE` 對應，不建議直接覆蓋舊版入口。

## 公開素材與證據

首頁已用字標替代未提供的自拍。生活文章不杜撰旅程或器材測試。Jobli 建議補可公開的測試輸入／輸出、競賽證明與本人分工。工作只加入已獲准的匿名架構與證據，沒有授權時保留文章，不使用生成圖冒充實機畫面。PDF 沿用已標示公開的履歷，去除原始作者識別與 XMP；上線前仍應核對可公開內容。
