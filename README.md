# MalBit 말빛 — 韓語旅行與基礎學習

專為繁體中文使用者設計的韓語學習 Web 應用，整合 **韓文 40 音發音表**、**10 大主題情境字卡**、**700 必學單詞庫**、**多元互動測驗** 與 **學習進度追蹤**（資料儲存於瀏覽器 `localStorage`，並透過 Web Speech API `ko-KR` 播放發音）。

- **線上網址（GitHub Pages）**：`https://xjia1109.github.io/Learn-korean/`
- **GitHub 儲存庫**：`https://github.com/xjia1109/Learn-korean`

---

## 技術棧

| 項目 | 版本 / 說明 |
| --- | --- |
| React | `^19.0.1`（實裝 `19.3.1`） |
| TypeScript | `^7.0.2`（實裝 `7.1.2`） |
| Vite | `^8.3.0`（實裝 `8.4.5`，需 Node.js `^20.19.0 \|\| >=22.12.0`） |
| Tailwind CSS | `^4.3.3`（實裝 `4.3.5`，透過 `@tailwindcss/vite` 整合） |
| 字型 / 圖示 | Google Fonts（`Noto Sans KR`、`Noto Sans TC`、`Outfit`、`Material Symbols Outlined`） |
| 發音功能 | 瀏覽器原生 `window.speechSynthesis`（`ko-KR`） |
| CI/CD 部署 | GitHub Actions → GitHub Pages |

---

## 專案結構

```text
Learn-korean/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions 自動建置與部署至 GitHub Pages
├── design/                   # 設計稿參考 HTML 與 prompt
├── src/
│   ├── components/           # 頁面與共用 UI 元件
│   ├── data/                 # 韓文 40 音、課程、單詞庫與測驗資料
│   ├── hooks/                # useMalbitState（localStorage 狀態管理）
│   ├── types/                # TypeScript 型別定義
│   ├── utils/                # 語音播放與時間格式化工具
│   ├── App.tsx               # 主應用程式與視圖切換
│   ├── index.css             # Tailwind CSS v4 與設計系統主題變數
│   └── main.tsx              # React 進入點
├── .env.example              # 環境變數範例檔（不含真實金鑰）
├── .gitignore                # Git 忽略規則
├── index.html                # HTML 模板
├── metadata.json             # 專案中繼資訊
├── package.json              # 套件依賴與 npm 腳本設定
├── package-lock.json         # 套件版本鎖定檔（請提交至 Git）
├── tsconfig.json             # TypeScript 設定
└── vite.config.ts            # Vite 設定（支援 VITE_BASE_PATH）
```

---

## 本地開發指南

### 1. 環境需求

- **Node.js**：建議 `22 LTS` 或以上（符合 Vite 8 要求：`^20.19.0 || >=22.12.0`）
- **npm**：建議 `10+`

> **Windows PowerShell 提示**：若系統執行原則（ExecutionPolicy）封鎖 `npm.ps1`，請改用 `npm.cmd`（例如 `npm.cmd install`、`npm.cmd run dev`）。

### 2. 安裝套件

```bash
npm install
# 或在 Windows PowerShell：
npm.cmd install
```

### 3. 常用指令（`package.json` scripts）

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（`http://localhost:3000`） |
| `npm run build` | 建置生產環境靜態檔案至 `dist/` |
| `npm run preview` | 本地預覽建置後的 `dist/`（`http://localhost:4173`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run lint` | 同 `typecheck`，執行型別檢查 |
| `npm run clean` | 跨平台刪除 `dist/` 建置輸出資料夾 |

### 4. 指定子路徑建置（選用）

專案已在 `vite.config.ts` 支援透過 `VITE_BASE_PATH` 環境變數設定靜態資源前綴（預設為 `/`）：

```bash
# macOS / Linux / Git Bash
VITE_BASE_PATH=/Learn-korean/ npm run build

# Windows PowerShell
$env:VITE_BASE_PATH = '/Learn-korean/'
npm.cmd run build
Remove-Item Env:VITE_BASE_PATH
```

---

## GitHub Actions 自動部署

本專案使用 [.github/workflows/deploy.yml](.github/workflows/deploy.yml) 將網站自動建置並部署至 **GitHub Pages**。

### 首次啟用步驟（只需設定一次）

1. 前往 GitHub 儲存庫頁面：`https://github.com/xjia1109/Learn-korean`
2. 點選 **Settings** → 左側選單 **Pages**
3. 在 **Build and deployment** → **Source** 下拉選單選擇 **`GitHub Actions`**
4. 確認此專案程式碼已推送至 `main` 分支，GitHub Actions 便會自動執行部署
5. 部署完成後，即可在 **Actions** 頁面看到網址，或直接瀏覽 `https://xjia1109.github.io/Learn-korean/`

### 工作流程說明

- **觸發條件**：
  - 推送程式碼至 `main` 分支（`push`）
  - 手動於 GitHub **Actions** 頁面點擊 **Run workflow**（`workflow_dispatch`）
- **建置流程（`build` job）**：
  1. 檢出程式碼（`actions/checkout@v4`）
  2. 安裝 Node.js `22` 並啟用 `npm` 快取（`actions/setup-node@v4`）
  3. 執行 `npm ci` 依 `package-lock.json` 穩定安裝套件
  4. 執行 `npm run typecheck` 進行型別檢查
  5. 以 `VITE_BASE_PATH: /${{ github.event.repository.name }}/` 執行 `npm run build`
  6. 複製 `dist/index.html` 為 `dist/404.html` 作為 SPA 路由回退
  7. 上傳 `./dist` 為 GitHub Pages artifact（`actions/upload-pages-artifact@v3`）
- **部署流程（`deploy` job）**：
  - 透過 `actions/deploy-pages@v4` 發布至 `github-pages` 環境，且透過 `concurrency` 避免多個部署互相中斷

---

## `.gitignore` 忽略規則說明

[.gitignore](.gitignore) 已涵蓋以下分類，避免將不必要的資料夾、快取與機敏檔案提交至版本庫：

- **套件依賴**：`node_modules/`、`.pnp*`、Yarn 快取目錄（保留 `package-lock.json` 以確保部署版本一致）
- **建置輸出**：`dist/`、`dist-ssr/`、`build/`、`out/`、`*.local`
- **快取與中繼檔**：`.vite/`、`.cache/`、`.turbo/`、`.eslintcache`、`.stylelintcache`、`*.tsbuildinfo`
- **測試覆蓋率與報告**：`coverage/`、`playwright-report/`、`test-results/`
- **環境變數與隱私金鑰**：`.env`、`.env.*`（例外保留 `.env.example`）、`*.pem`、`*.key`、`*.crt`、`*.cert`、`*.p12`、`*.pfx`、`secrets/`、`credentials.json`
- **紀錄檔**：`logs/`、`*.log`、`npm-debug.log*`、`yarn-*.log*`、`pnpm-debug.log*`
- **暫存與備份檔**：`tmp/`、`temp/`、`*.tmp`、`*.temp`、`*.bak`、`*.swp`、`*.swo`、`*~`
- **編輯器與作業系統**：`.vscode/*`（例外保留 `.vscode/extensions.json`）、`.idea/`、`.DS_Store`、`Thumbs.db`、`Desktop.ini` 等

---

## 專案初始化與設定紀錄

以下為本次專案工程化設定所執行的項目與驗證結果（2026-12-23）：

1. **整理與優化 `package.json`**：
   - 更新專案名稱為 `malbit-learn-korean`、版本 `1.0.0` 與專案描述。
   - 依實際 `src/` 程式碼依賴進行精簡，移除未使用的 AI Studio 範本套件（`@google/genai`、`express`、`dotenv`、`@types/express`、`tsx`、`autoprefixer`、`esbuild`、`lucide-react`），並將建置工具（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`）移至 `devDependencies`。
   - 將 `clean` 腳本改為跨平台 Node.js 指令，新增 `typecheck` 腳本。
   - 執行 `npm.cmd install` 完成安裝（新增 43 個套件，0 個安全性漏洞），並產生 `package-lock.json`。
2. **調整 `vite.config.ts`**：
   - 新增 `base: process.env.VITE_BASE_PATH || '/'`，相容本地開發與 GitHub Pages 子路徑部署。
   - 移除 `optimizeDeps.include` 中未使用的 `lucide-react`。
   - 將 `__dirname` 替換為 `import.meta.dirname`，消除 Vite 8 native config loader 警告。
3. **驗證專案可正常運行**：
   - `npm.cmd run typecheck`：通過（Exit code `0`）。
   - `npm.cmd run build`（預設與 `VITE_BASE_PATH=/Learn-korean/`）：成功產出 `dist/`，0 警告，建置時間約 `647ms`，且確認 `dist/index.html` 正確載入 `/Learn-korean/assets/...`。
   - 啟動 Vite 開發伺服器並探測 `http://127.0.0.1:3000/` 與 `/src/main.tsx`：均回應 `HTTP 200`，頁面含 `#root` 與 `MalBit` 標題。
   - `npm.cmd run clean`：確認可跨平台移除 `dist/`。
4. **建立 GitHub Actions 部署流程**：
   - 新增 `.github/workflows/deploy.yml`，支援 `push`（`main`）與手動觸發，包含 `typecheck`、子路徑建置、SPA `404.html` 回退與 GitHub Pages 自動部署。
5. **完善 `.gitignore`**：
   - 分類整理依賴、建置輸出、快取、測試報告、環境變數／私鑰、日誌、暫存檔、編輯器與作業系統中繼檔，同時保留 `.env.example`、`package-lock.json` 與 `.vscode/extensions.json`。
6. **撰寫 `README.md`**：
   - 紀錄專案簡介、技術棧、目錄結構、本地指令、GitHub Pages 啟用步驟、`.gitignore` 規則與本次設定紀錄。
