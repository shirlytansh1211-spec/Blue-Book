# 藍圖賬（Blue-Book）— 青年婚育補助指南

青年婚育補助試算、全台縣市補助比較與伴侶共同收支賬本的前端 Web 應用程式。

## 技術棧

- **Frontend**：React 19 + TypeScript
- **Build Tool**：Vite 8
- **Styling**：Tailwind CSS v4 (`@tailwindcss/vite`)

## 環境需求

- **Node.js**：`>= 20.0.0`（建議 LTS 版本）
- **npm**：隨 Node.js 附帶安裝

> [!NOTE]
> **Windows PowerShell 使用提醒**：若執行 `npm` 時出現 `npm.ps1 cannot be loaded because running scripts is disabled on this system`，可改用 `npm.cmd`（例如 `npm.cmd install`），或在 PowerShell 執行一次 `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` 解除使用者層級限制。

## 本地開發與啟動

```bash
# 1. 進入專案目錄
cd Blue-Book

# 2. 安裝相依套件
npm install

# 3. 啟動本地開發伺服器（預設 http://localhost:3000）
npm run dev
```

## 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（port `3000`，支援區域網路存取） |
| `npm run lint` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run typecheck` | 同 `npm run lint`，執行完整型別檢查 |
| `npm run build` | 建置正式環境靜態檔案至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 建置結果（port `4173`） |
| `npm run clean` | 跨平台清除 `dist/` 建置輸出目錄 |

## `.gitignore` 設計說明

本專案的 `.gitignore` 已設定排除以下類別檔案，避免誤傳不必要或敏感的內容至 GitHub：

- **相依套件與鎖定暫存**：`node_modules/`、`.pnp*`（保留 `package-lock.json` 以確保 CI/CD `npm ci` 版本一致）
- **建置輸出與快取**：`dist/`、`dist-ssr/`、`build/`、`coverage/`、`.vite/`、`.cache/`、`*.tsbuildinfo`
- **環境變數與隱私憑證**：`.env`、`.env.*`（僅保留範本 `!.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.p12`、`secrets/`
- **執行紀錄與暫存檔**：`logs/`、`*.log`、`npm-debug.log*`、`*.tmp`、`*.bak`、`*.swp`、`*~`
- **作業系統與編輯器設定**：`.DS_Store`、`Thumbs.db`、`desktop.ini`、`.vscode/*`（保留 `!.vscode/extensions.json`）、`.idea/`

## GitHub Actions 自動部署（GitHub Pages）

本專案已透過 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) 設定 CI/CD 自動部署流程。

### 首次啟用設定（僅需設定一次）

1. 將專案變更推送到 GitHub `main` 分支：
   ```bash
   git add .
   git commit -m "chore: configure project setup, gitignore, GitHub Pages workflow, and README"
   git push origin main
   ```
2. 前往 GitHub Repository 的 **Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 下拉選單中選擇 **GitHub Actions**。
4. 前往 **Actions** 分頁，確認 `Deploy Blue-Book to GitHub Pages` 工作流程執行成功後，即可透過 GitHub Pages 網址存取網站（預設為 `https://shirlytansh1211-spec.github.io/Blue-Book/`）。

### 部署流程說明

- **觸發時機**：推送至 `main` 分支時自動觸發，亦可在 GitHub **Actions** 頁面手動點擊 **Run workflow** 執行。
- **CI 檢查與建置**：執行 `npm ci` → `npm run lint`（型別檢查）→ `npm run build`。
- **子路徑處理**：`vite.config.ts` 支援透過環境變數 `VITE_BASE_PATH` 設定部署基底路徑；Workflow 建置時會自動帶入 `/<repository-name>/`，確保 GitHub Pages 靜態資源路徑正確載入，同時不影響本地開發時的 `/` 根路徑。

## 專案設定與驗證紀錄

1. **`package.json` 整理**：
   - 更新專案名稱為 `blue-book`（v1.0.0）與專案描述，補齊 `engines` 規範。
   - 精簡未使用的樣板套件（移除未實際引用的後端/AI 樣板相依），並將 Vite、Tailwind CSS、TypeScript 等建置工具歸類至 `devDependencies`。
   - 將 `clean` 腳本改寫為 Node.js 跨平台指令，確保 Windows 與 Linux/macOS 皆可正常執行。
2. **相依套件安裝與啟動驗證**：
   - 執行 `npm install` 安裝 43 個相依套件並產生 `package-lock.json`（0 vulnerabilities）。
   - 執行 `npm run lint`（`tsc --noEmit`）通過無錯誤。
   - 執行 `npm run build`（含 `VITE_BASE_PATH=/Blue-Book/`）建置成功。
   - 啟動 `vite` 開發伺服器（port `3000`）並確認可正常回應 HTTP 200。
3. **部署與版控配置**：
   - 建立 `.github/workflows/deploy.yml` 實現 GitHub Pages 自動化檢查與部署。
   - 更新 `.gitignore` 防護開發暫存檔、建置產物與環境隱私設定檔。
