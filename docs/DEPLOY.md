# BRIAN｜從測試副本到期末正式站

## 0. 發布方向

`目前測試資料夾（只讀取） → 全新本機交件副本 → 新 GitHub 倉庫 → GitHub Pages`

不要把文件包解壓到測試資料夾，不要在測試資料夾執行 `git init`、`npm ci` 或 `npm run build`。不要使用 `/MIR`、`/MOVE`、`git push --force`。這份包是文件和部署模板，不會代替你的網站原始碼。

## 1. 建立新的交件副本（Windows PowerShell）

開新的 PowerShell，切到目前已測好的專案根目錄（有 package.json），再執行以下整段。來源只讀取。副本在來源的上一層；若同名已存在，立即停止，不覆蓋。

```powershell
$src = (Get-Location).Path
foreach ($name in @('src','public','scripts','index.html','package.json','package-lock.json')) {
  if (-not (Test-Path -LiteralPath (Join-Path $src $name))) { throw "Missing: $name" }
}
$release = Join-Path (Split-Path -Parent $src) 'brian-portfolio-release'
if (Test-Path -LiteralPath $release) { throw "Destination already exists: $release" }
New-Item -ItemType Directory -Path $release -ErrorAction Stop | Out-Null
robocopy $src $release /E /XJ /R:1 /W:1 /XD .git .github node_modules dist .vite .vscode /XF '.env*' '.npmrc' '*.log' '*.zip' '*.7z' '*.pem' '*.key' '*.pfx' 'CNAME'
if ($LASTEXITCODE -ge 8) { throw 'Copy failed. Do not publish the partial copy.' }
Set-Location -LiteralPath $release
Get-Location
```

Robocopy 的 0–7 不是致命複製錯誤。以上是排除清單，不保證已移除所有私有檔案；上傳前仍須檢視 staged 清單及檔案內容。`public/` 會公開，包含履歷、照片及預設直接複製的資產。若有私人附件或設定，只在副本移除。若專案用 `.npmrc` 設定非敏感安裝選項，先確認內容，必要時在副本重建不含權杖的設定。

把交件包的 `README.md`、`docs/` 合併至這個新副本。`templates/pages.yml` 複製到副本的 **`.github/workflows/pages.yml`**，不要把整個 ZIP 放進倉庫。舊倉庫的 Pages 或 CI 設定不複製；若需要其他 CI，逐項確認後再帶。專案若指定 Node 版本，讓本機和 workflow 一致；模板用 22 系列。

## 2. 先確認專案子路徑，再在副本建置

以下名稱以 `brian-portfolio` 為例，實際倉庫不同就替換。先閱讀副本的 `vite.config.js`（若檔名是 `.mjs` 或 `.ts` 則看實際檔）。既有 `base` 若已正確支援倉庫子路徑，保留並讓 workflow 使用同一介面；否則只在現有 `defineConfig` 加入或調整 `base`，不要重貼整檔或刪除插件：

```js
base: process.env.PAGES_BASE || '/',
```

這個設定只管 Vite。若純 HTML 生成器或公開資產用寫死的 `/...` 網址，也要檢查其是否包含倉庫前綴或使用正確的相對路徑。用 Vite 的 `import.meta.env.BASE_URL` 組 Vue 端的公開資產網址時，先確認現有 helper，避免重複前綴。保留現有 router 模式；若採 hash 路由，不需要為每個 SPA 深連結新增伺服器規則。

```powershell
$env:PAGES_BASE = '/brian-portfolio/'
node --version
npm.cmd ci
# 上一個成功後才執行下一個
npm.cmd run build
node scripts/check-dist.mjs
npm.cmd run preview
```

開終端機顯示的 `Local`，必要時加上 `/brian-portfolio/`。測 Jobli、上高地、兩張文章證據、履歷下載及純 HTML 閱讀版，確認實際請求沒有 404。`preview` 不會重建，不能拿舊 `dist/` 判定原始碼有沒有更新。完成後 `Ctrl+C`，可執行 `Remove-Item Env:PAGES_BASE` 清除當前 PowerShell 的暫時設定。

## 3. 第一次上傳：建立全新 GitHub 倉庫

1. 登入 GitHub 後按 **New repository**。Owner 核對為 `Brian7414sprouts`（假定是你的帳號）；Repository name 建議 `brian-portfolio`。如果同名已存在，不要把它當空倉庫，改用新名稱或走下方既有倉庫流程。
2. 需要讓老師未登入就查看時，在確認素材可公開後選 Public。不要勾選初始 README、`.gitignore` 或 License，避免與本機第一次 commit 產生兩套歷史。
3. 在新倉庫 **Code → HTTPS** 複製實際 URL。以下只在交件副本執行。已有 `.git` 就停止，先檢查所在位置，不要重設 remote。

```powershell
Get-Location
if (Test-Path -LiteralPath '.git') { throw 'Already a Git repository. Verify the folder first.' }
git init -b main
# 確認已有 .gitignore；至少忽略 node_modules/、dist/、.env*、*.log
git add --all
git diff --cached --name-only
git diff --cached --stat
```

清單若有 `node_modules/`、`dist/`、機密或未授權素材，先不要 commit。只在副本修正 `.gitignore`，用 `git rm --cached -- <檔案>` 取消該項暫存（目錄需 `-r`）。確認無誤後：

```powershell
git commit -m "Publish BRIAN portfolio for final review"
$repoUrl = Read-Host 'Paste the new GitHub repository HTTPS URL'
git remote add origin $repoUrl
git remote -v
# 上面顯示的 push URL 必須是剛新建的倉庫，才執行下一行
git push -u origin main
```

第一次 push 若跳登入，用 Git Credential Manager 的瀏覽器登入；不要把 token 寫進檔案或命令。若出現非 fast-forward，先確認是不是選到既有倉庫，不要 force push。

## 4. 第一次發布 GitHub Pages

1. 用新倉庫 **Settings → Pages → Build and deployment → Source → GitHub Actions**，不要同時使用 Deploy from a branch。
2. **Actions → Deploy BRIAN to GitHub Pages → Run workflow → main**。這個模板是手動發布，push 本身不會上線。
3. Workflow 先安裝相依套件、build、跑 `check-dist.mjs`，再上傳 `dist/`，部署到 `github-pages` 環境。Actions 的 deploy 通過後，從 **Settings → Pages** 開實際地址，不要靠帳號拼網址。
4. 用無痕視窗驗收公開倉庫及站點；之後把 Pages 顯示的 URL 填回 README，再 commit/push。只改 README 時，網站本體不變，不必重跑部署；驗收表分別記錄線上站部署 SHA 與文件最新 SHA。若老師要求兩者同一 SHA，再手動部署一次。

## 5. 已有正式站才用：先比對，後升版

已有既有 GitHub 正式倉庫或其他主機時，先記下正式網址、目前成功部署的 commit SHA、工作流程及 DNS 設定。**另開新路徑 clone 正式倉庫**（不要和測試資料夾或上面新副本混在一起），建立 `release/portfolio-final` 分支。從已驗證副本選擇性複製 `src/`、`public/`、必要 build scripts 及文件，保留現有正式部署設定，審查每個差異及必要刪除。對 `vite.config`、`package*` 和 `.github/workflows` 用 Git diff 逐項合併，不整包覆蓋。推發布分支並開 PR；合併可能觸發既有自動部署，不要在核准前合併。合併後按既有方式部署，驗收失敗則 revert 該次發布 commit／PR 並重新部署；不覆蓋測試、不重寫正式歷史。

## 6. 線上查驗與交件

倉庫根目錄 README 要能看到：緣起、技術主幹、拓撲、部署指令、FAQ、公開站及配置圖。報告時帶 Pages URL、倉庫 URL、對應 Actions run 和 commit。用 `docs/ACCEPTANCE.md` 登記實測，不先填「通過」。GitHub Pages 的預設 `github.io` 是 HTTPS，但不是自訂網域；若課綱仍要求自訂網域或指定主機，依最新規定另外確認，不把這一步當作已符合。

參考：[GitHub Pages 發布來源](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) · [自訂 GitHub Actions 工作流程](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages) · [Vite 靜態部署](https://vite.dev/guide/static-deploy.html)
