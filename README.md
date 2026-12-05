# 示波器程式架構比較

## 系統架構

```mermaid
flowchart TB
  subgraph computer["電腦端｜Windows / VS Code 執行環境"]
    direction TB

    subgraph interfaces["介面層"]
      direction LR
      tkinter["Tkinter UI<br/>visa_scope_tools.py"]
      dashboard["VS Code Dashboard<br/>Webview：狀態、量測、設定、波形"]
      agent["VS Code Chat / Agent<br/>Language Model Tools"]
    end

    subgraph extension["VS Code Extension Host"]
      direction TB
      host["命令處理、Webview 訊息與 Agent tools"]
      agentRead["Agent 讀取工具<br/>狀態、量測、設定"]
      confirm["Agent 設定寫入工具<br/>VS Code 逐次確認"]
      backendMode{"connectionMode"}
      demo["DemoScopeBackend<br/>模擬資料，不連接儀器"]
      pythonBackend["PythonScopeBackend"]
      bridge["Python bridge<br/>JSON Lines request / response"]
    end

    subgraph shared["共用 Python 儀器操作層"]
      direction LR
      application["ScopeApplication<br/>輸入驗證與操作流程"]
      service["ScopeService<br/>VISA、SCPI、波形擷取"]
      visa["PyVISA / VISA runtime"]
    end

    tkinter --> application
    dashboard --> host
    agent --> host
    host --> agentRead
    host --> confirm
    host --> backendMode
    backendMode -->|demo| demo
    backendMode -->|visa| pythonBackend
    agentRead -->|限 VISA 資源| pythonBackend
    confirm -->|核准後，限 VISA 資源| pythonBackend
    pythonBackend --> bridge --> application
    application --> service --> visa
  end

  instrument["實體示波器<br/>Keysight DSOX1102G"]
  visa <-->|VISA / SCPI| instrument
```

Tkinter 與 VS Code 的 VISA 模式共用 Python 應用層和服務層；VS Code Demo 模式只使用模擬資料。開發中的 Extension 以 Python interpreter 啟動 source bridge，已安裝的 Windows x64 VSIX 則使用隨套件附上的 bridge EXE。Agent 的讀取／設定工具透過 VISA backend 操作目前選取的實體儀器，設定寫入會在每次呼叫前要求確認。

## 比較範圍

本文分開記錄 Git 程式碼沿革與 VSIX 打包產物沿革。**Git commit hash 和 Extension 的 VSIX version 是兩種不同的版本識別，兩者不一定一對一對應。**

### Git 程式碼沿革

- `296cb25` — `Move root Markdown files into docs`
- `84e618f` — `Add shared scope layers and VS Code dashboard`
- `f20b9cf` — `Connect VS Code extension to VISA scope`
- `e2503b0` — `Package extension bridge and add Activity Bar entry`
- `0a8aa7e` — `Add read-only VS Code Agent scope tools`
- `ab2009c` — `Add waveform pop-out and agent settings tool`
- `7c0cc17` — `Move architecture guide to repository README`

`0a8aa7e` 提交 VS Code Agent 的唯讀工具整合，包括示波器狀態、量測和設定查詢；VSIX `0.1.4` 是以該 commit 所收錄的程式碼內容打包。

VSIX `0.1.5` 加入 Waveform Pop Out／Dock 編輯器面板，以及 Agent 套用示波器設定的工具；設定寫入工具已完成編譯，實機確認測試狀態見「驗證狀態」。

`84e618f` 將儀器功能從 Tkinter UI 拆出，並新增使用模擬資料的 VS Code Extension。`f20b9cf` 加入 Extension Host 到 Python 的 JSON Lines 橋接；`e2503b0` 加入 Windows x64 bridge 的可重複打包流程、明確區分 F5 與安裝版 runtime，並增加 Activity Bar／側欄 Dashboard 入口。

### VSIX 版本概述

本機建置的 VSIX 版本為 `0.1.0`–`0.1.5`。這些是逐步開發和測試時產生的套件，不是各自獨立的 Git commit；每版內容差異見「VSIX 打包版本沿革」。

## 架構總覽

### 前一版

```text
使用者
  │
  ▼
visa_scope_tools.py
  ├─ Tkinter 視窗、分頁與元件狀態
  ├─ 操作流程與輸入驗證
  ├─ 背景執行緒、結果佇列與錯誤對話框
  ├─ PyVISA 資源探索、連線開啟與關閉
  ├─ SCPI 查詢與設定
  ├─ 波形資料轉換與繪圖
  └─ CSV 匯出
```

儀器通訊和 UI 事件處理都在 `ScopeToolsApp` 中。功能雖然可用，但其他介面若要重用儀器操作，容易需要複製既有邏輯或直接依賴 Tkinter 程式。

### 分層與 Demo 版（`84e618f`）

```text
Tkinter UI
  │
  ▼
ScopeApplication（共用操作入口與部分驗證）
  │
  ▼
ScopeService（VISA、SCPI、波形擷取與轉換）
  │
  ▼
示波器

VS Code Extension
  ├─ Extension Host（命令、Webview 訊息與檔案存取）
  ├─ Webview（HTML/CSS/JavaScript dashboard）
  └─ DemoScopeBackend（模擬資料；尚未連到 Python 或實體示波器）
```

此版本的 Python 與 Extension 是兩條分開的執行路徑：Tkinter 使用 Python 應用層和服務層，Extension 則呼叫 TypeScript 模擬 backend。

### 目前架構（`ab2009c` 與 VSIX `0.1.5`；Agent 設定寫入須逐次確認）

```text
Tkinter UI → ScopeApplication → ScopeService → PyVISA/VISA → 示波器

VS Code Extension
  ├─ Dashboard Webview
  ├─ Waveform Webview（Pop Out 時開啟；接收 Extension Host 同步資料）
  └─ Extension Host
       │ JSON Lines
       ▼
     Python bridge → ScopeApplication → ScopeService → PyVISA/VISA → 示波器

VS Code Chat/Agent
  └─ Language Model Tools（狀態、量測、設定讀取；設定寫入需逐次確認）
       └─ Extension Host → Python bridge → ScopeApplication → ScopeService → 示波器
```

F5 開發模式由 Extension Host 啟動設定的 Python interpreter 和原始 bridge；已安裝的 Windows x64 VSIX 則啟動隨套件附上的 PyInstaller onedir `.exe`。兩種 bridge 均以標準輸入／輸出的一行一筆 JSON request/response 呼叫共用的 `ScopeApplication`。Demo backend 仍可透過 `dsox1102g.connectionMode` 切換；預設模式為 VISA。Agent 工具需先在 Dashboard 選取 VISA backend 和資源，工具呼叫時會重新確認 backend/resource 仍存在。讀取工具不改變儀器；設定寫入工具只接受目前 Dashboard 選取的 VISA resource，並在每次呼叫前顯示通道、數值與資源的 VS Code 確認提示，未指定的設定維持原值。Waveform Pop Out 使用第二個 WebviewPanel 顯示圖表；擷取仍由 Dashboard 的單一 backend 執行，資料由 Extension Host 同步至獨立面板，Dock 或關閉面板即可返回 Dashboard。

## 主要差異

| 面向 | 原始版 | 分層與 Demo 版（`84e618f`） | 目前版（`ab2009c`） |
|---|---|---|---|
| 儀器服務 | VISA 資源探索、連線、SCPI 指令和波形轉換混在 Tkinter app 類別中 | 集中於 `scope_service.py` 的 `ScopeService` | 維持共用服務層；Tkinter 和 Extension 都可透過它操作儀器 |
| 應用流程 | UI 方法直接選擇並呼叫儀器操作；輸入檢查也在 UI | 新增 `scope_application.py` 的 `ScopeApplication`，提供操作入口、通道與設定值驗證、量測格式化 | Extension bridge 呼叫同一個 `ScopeApplication`，由 Python 層驗證並執行操作 |
| Tkinter UI | 同時負責 UI、工作排程、VISA 連線與 SCPI 操作 | 負責畫面、使用者確認、背景工作的 UI 協調和呈現；儀器操作透過應用層呼叫 | 維持分層呼叫方式 |
| VS Code UI | 無 | 新增 Webview dashboard，含 Overview、Measurements、Settings、Waveform 分頁 | Dashboard 可切換 VISA／Demo backend；新增 Activity Bar 圖示與側欄入口，並保留命令面板；Agent 可讀取並（逐次確認後）套用設定；Waveform 支援 Pop Out／Dock |
| Extension backend | 無 | 有 `ScopeBackend` 介面和 `DemoScopeBackend`，僅產生模擬資料 | `PythonScopeBackend` 透過 JSON Lines 呼叫共用 Python bridge；F5 用 source bridge，安裝版用隨 VSIX 封裝的 Windows x64 EXE；Demo backend 保留；Agent 可讀取狀態、量測、設定，並在每次確認後套用通道刻度／時基 |
| 硬體連線生命週期 | Tkinter 直接操作實體 VISA 儀器 | Tkinter 透過 Python 服務操作儀器；Extension 尚未連實體硬體 | bridge 在 Extension 工作階段期間啟動；服務目前仍為每次操作分別開啟和關閉 VISA 連線 |
| 設定值格式 | Tkinter 原生處理 | Demo 使用數值資料 | 將儀器回傳的 `+1.00E+00` 等 SCPI 數字正規化，避免 HTML number input 清空欄位 |
| 測試與實機驗證 | 沒有這次新增的服務／應用層單元測試 | 新增假 VISA 儀器及應用層測試；12 個 Python 測試通過 | 16 個 Python 測試通過；VSIX `0.1.3` 已驗證封裝 bridge、Activity Bar，並在實機驗證狀態、量測、波形、設定讀回與套用 |

## VSIX 打包版本沿革

以下版本是可安裝的 Windows x64 VSIX。每次升版都產生新的 `.vsix`，舊版不會因為新版建置而自動更新；安裝時應確認選取的版本。

`0.1.0`–`0.1.3` 的早期 VSIX 是在早期開發工作目錄持續演進時建置；這段期間沒有保留逐版、可精確還原的 Git HEAD 記錄，因此不應把某一個 commit 視為這些版本的唯一來源。`e2503b0` 記錄整合後的 bridge 打包、Activity Bar 與側欄 source，並將 Extension manifest 版本定為 `0.1.3`。

| VSIX 版本 | 可追溯的 Git 狀態 | 主要變更與執行方式 |
|---|---|---|
| `0.1.0` | 無獨立對應 commit；程式碼由後續提交前的本機工作目錄演進產生。 | 首個連接實體 VISA 的 Extension 版本；含 Python JSON Lines bridge、TypeScript `PythonScopeBackend`、VISA／Demo 模式和 Python source bridge。VISA 模式需要 Python、PyVISA 和 VISA runtime。 |
| `0.1.1` | 無獨立對應 commit；程式碼由後續提交前的本機工作目錄演進產生。 | 改為 Windows x64 onedir `.exe`，封裝 Python bridge 和 Python runtime；加入 PyInstaller／VSIX 打包流程。仍依賴外部 VISA runtime。F5 當時可能使用已建好的 EXE。 |
| `0.1.2` | 無獨立對應 commit；程式碼由後續提交前的本機工作目錄演進產生。 | Connection 提示加入 bridge runtime 標示，但 F5 仍可能優先使用 EXE，因此標示與預期開發路徑未完全一致。 |
| `0.1.3` | 整合後的主要程式碼提交為 `e2503b0`；早期打包步驟仍無逐版 commit 記錄。 | 修正 F5 固定使用 Development Python bridge；安裝版使用 bundled EXE。新增 Activity Bar 圖示和 Scope Tools 側欄入口，保留命令面板入口。 |
| `0.1.4` | 內容提交為 `0a8aa7e`。 | 新增 VS Code Language Model Tools：唯讀查詢示波器狀態、CH1/CH2 Vpp 與頻率、通道垂直刻度和水平時基。Agent 使用 Dashboard 最近選取的 VISA 資源，呼叫前重新驗證；不提供設定寫入工具。 |
| `0.1.5` | 內容提交為 `ab2009c`。 | Waveform 支援 Pop Out／Dock獨立編輯器視窗；Agent 新增設定寫入工具，可設定通道垂直刻度和／或水平時基，每次操作都要確認 VISA 資源和設定值。 |

### 版本變更方向

- **已完成：** 從 Demo dashboard 到 VISA 實機操作、Python runtime 封裝、VSIX 打包、Activity Bar／側欄 Dashboard 入口，以及 VS Code Agent 唯讀查詢與逐次確認的設定寫入工具。
- **已確認的版本陷阱：** 不應只看 runtime 文字推測程式分支；`0.1.2` 的 F5 曾會使用已存在的 EXE。`0.1.3` 才把 `ExtensionMode.Development` 的 Python 路徑優先順序固定下來。
- **使用者安裝注意事項：** 若已安裝舊 VSIX，需明確安裝新版本並重新載入 VS Code；打包產生新檔不會自動更新已安裝的 Extension。
- **目前限制：** 發行套件僅支援 Windows x64。Python 和 PyVISA runtime 隨 bridge 封裝，但實體連線仍要求使用者系統上有相容的 VISA runtime／backend。Agent 工具需要 VS Code `1.100` 或更新版本；可寫入的範圍限於通道垂直刻度和水平時基。

## 目前各層的責任

### `scope_service.py`：硬體服務層

- 使用 PyVISA 列舉 backend 和 VISA 資源。
- 為每個操作開啟儀器連線、設定 timeout，完成後關閉儀器與 ResourceManager。
- 執行狀態、量測、設定、波形相關 SCPI 指令。
- 將波形 preamble 與 binary samples 轉成一般 Python 資料結構。
- 回傳 `ScopeStatus`、`ScopeMeasurements`、`ScopeSettings`、`WaveformData` 等資料模型。

目前服務採取**每次操作各自開啟並關閉連線**的方式，並非持續保持一條儀器連線。

### `scope_application.py`：應用流程層

- 提供可由介面呼叫的操作入口。
- 驗證通道、設定數值和波形通道選擇。
- 將設定輸入整理成 `SettingsChange`，再交給服務套用。
- 提供量測值的共用格式化規則。

它不建立 Tkinter 視窗，也不直接送出 SCPI 指令。對話框等互動仍由各 UI 決定。

### `visa_scope_tools.py`：Tkinter UI

- 建立連線面板、分頁、輸入欄位、按鈕和波形畫布。
- 讓儀器工作在背景執行，並把完成結果更新到 Tkinter 元件。
- 顯示確認／錯誤對話框、繪圖及匯出 CSV。
- 透過 `ScopeApplication` 呼叫儀器操作，不直接匯入 PyVISA 或發送 SCPI。

因此這個檔案仍然較長：目前的 Tkinter 各分頁、繪圖和互動程式碼仍集中在同一個 UI 類別；硬體層分離不會自動把 UI 模組拆小。

### `vscode-extension/`：VS Code Extension

- `src/extension.ts` 建立 Webview、處理訊息並路由操作。
- `package.json` 宣告 Activity Bar 容器、側欄 Webview View、命令、設定及打包命令。
- `media/scope-icon.svg` 提供 Activity Bar 專屬示波器圖示；側欄 View 提供開啟完整 Dashboard 的入口。
- `src/scopeBackend.ts` 定義 VISA／Demo backend 共用的介面和資料契約。
- `src/pythonScopeBackend.ts` 啟動 bridge 子程序，管理 JSON Lines 請求、回應、逾時和程序結束。
- `src/scopeAgentTools.ts` 註冊 VS Code Language Model Tools，可讀取狀態、量測和設定，也可套用通道垂直刻度和／或水平時基。設定寫入每次呼叫都顯示含 VISA resource 與變更值的確認提示，確認後重新檢查目標資源；未指定的設定先讀回並保持原值。
- `media/waveformChart.js` 提供 Dashboard 與獨立 Waveform Webview 共用的 canvas 繪圖；Waveform 獨立面板只接收 Dashboard 擷取後的資料，不另開儀器操作路徑。
- `scope_bridge.py` 將 bridge 命令轉交 `ScopeApplication`，並序列化結果；診斷輸出送到 stderr，stdout 保留給協定訊息。
- `src/demoBackend.ts` 保留模擬狀態、量測、設定及波形資料。
- `media/dashboard.js` 與 `media/dashboard.css` 負責 Webview 的互動和呈現。
- `scripts/copy-python.mjs` 在編譯時把 bridge 與共用 Python 模組複製到 Extension 資源。
- `scripts/build-bridge.mjs` 使用 PyInstaller 建立 onedir Windows x64 bridge，並把 bundle staging 到 Extension 的 `bin/win32-x64/`。

VISA 模式是預設值；安裝版透過內附 bridge EXE 和系統 VISA runtime 存取實機。Demo 模式明確標示為模擬資料，不會連接或修改實體儀器。對實機套用設定前，Webview 會要求使用者確認。讀取／套用後，SCPI 數字格式會先轉為 HTML number input 可接受的普通數值字串。

## 對「操作行為一致」的實際進度

在 `f20b9cf` 後，兩種 UI 已共用 Python 應用層和服務層，Extension 透過 bridge 使用相同的操作流程；`e2503b0` 則完善安裝版／開發版的 bridge 選擇和 Extension 入口：

1. Tkinter 呼叫 Python `ScopeApplication`。
2. VS Code Extension 的 VISA backend 經 JSON Lines bridge 呼叫 Python `ScopeApplication`。
3. Demo 模式仍由 TypeScript `DemoScopeBackend` 提供模擬資料。
4. Extension Host 會檢查訊息資料型別，Python 應用層負責通道和設定值等操作規則；Webview 另有表單即時檢查。
5. 已提交的 VS Code Agent 工具可讀取狀態、量測和設定；目前工作目錄另加入可套用通道刻度／時基的工具，需逐次確認後才寫入目前 Dashboard 選取的 VISA 儀器。

手動實機驗證已確認 Extension 可讀取狀態、量測和波形，也能套用設定並讀回結果。這表示實體硬體路徑已接通；但錯誤復原、連線中斷等情境仍可再補自動化整合測試。

## 下一階段修改方向

1. **在乾淨 Windows x64 環境驗證 VSIX**：使用者機器不複製 repo／`.venv`，安裝 `0.1.4`，分別測 Demo 和實機連線；實機測試需安裝相容 VISA runtime。
2. **完善發行中繼資料**：目前 `vsce package` 提示缺少 `repository` 欄位及 LICENSE 檔；若要公開分發，先確認授權並補上 repository、license、發行者等資訊。
3. **補充 bridge 失敗情境測試**：涵蓋 EXE／Python 啟動失敗、程序非預期結束、逾時、缺少 VISA runtime 和儀器拔除。
4. **擴大平台支援前建立各平台產物**：目前只有 Windows x64 bridge；如要支援 macOS、Linux 或 ARM，需各自建置、封裝和實測原生 bridge，並依平台選取正確 bundle。
5. **改善儀器識別資訊**：目前 Overview 的「Instrument identity」顯示 VISA resource address；可考慮讀取並顯示儀器的 `*IDN?` 回應。
6. **依實測評估即時波形效率**：目前服務每次操作都重新建立和關閉 VISA 連線；若更新頻率或效能不足，再考慮長連線或工作階段管理。

## 驗證狀態

`84e618f` 的歷史驗證：

- `python -m unittest discover -v`：12 個 Python 測試通過。
- `npm run compile`：VS Code Extension TypeScript 編譯成功。
- Python 檔案編譯檢查及 `git diff --check` 通過。

`f20b9cf`、`e2503b0`、`0a8aa7e`、`ab2009c` 與 VSIX 後續版本的驗證：

- `python -m unittest discover -v`：16 個 Python 測試通過；Python 檔案編譯檢查通過。
- `npm run compile`：TypeScript 編譯成功，且將共用 Python bridge 和應用／服務模組複製到 Extension 資源。
- Dashboard JavaScript 語法檢查及 `git diff --check` 通過。
- 已在 VS Code Extension Development Host 連接實體 DSOX1102G，驗證狀態回報無儀器錯誤、量測與波形擷取，以及 CH1 設定套用後的讀回結果（`3 V/div`、`0.0002 s/div`）。
- 實機測試發現儀器會回傳 `+1.00E+00`、`+200.0E-06` 等 SCPI 數字；Extension 已將其正規化後填入設定欄位。
- `0.1.0` 至 `0.1.3` VSIX 均在本機成功封裝；套件檢查確認 `0.1.3` 包含 bridge EXE、Python runtime、Activity Bar 圖示和側欄 View。
- `0.1.3` 的 bundled EXE 已透過 Extension backend 讀取實機狀態；F5 畫面確認顯示 Development Python bridge，已安裝版畫面確認顯示 Bundled Windows x64 executable。
- `0.1.4` VSIX 已成功封裝；套件內容確認包含三個唯讀 Language Model Tools 宣告及 Extension Host 實作。已在 VS Code Chat/Agent 中以實機測試三個工具：狀態回報 DSOX1102G、CH1 `3.00 V/div`、CH2 `5.00 V/div`、時基 `200 µs/div`、`No error`；CH1 量測為 `3.0 Vpp`、`1.00026 kHz`；CH2 設定讀回 `5.00 V/div`、`200 µs/div`。
- `0.1.5` VSIX 封裝內容包含 Agent 設定寫入工具和 Waveform Pop Out／Dock；工具程式已通過 TypeScript 編譯。Agent 設定寫入尚待 F5 Chat/Agent 與實機驗證；需逐次檢查 VS Code 確認提示，並在寫入後讀回確認儀器設定。
- 尚未在沒有 repo／`.venv` 的另一台電腦完成安裝與實機驗證；bundled EXE 仍依賴該電腦的 VISA runtime。
- `e2503b0` 已提交 `requirements-build.txt`、PyInstaller bridge 建置腳本、VSIX 打包相依套件及 Activity Bar 實作；VSIX 和建置產物維持為未追蹤的本機產物。
