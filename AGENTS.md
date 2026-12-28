# 國際跳棋 10×10 (`draughts`) — Workspace Guide

- **授權**：MIT License（純前端零相依輕量版；另有 GPL-3.0 搭載 Scan 3.1 WASM 之 `draughts-master` 與 `draughts-brilliant`）。
- **規則標準**：FMJD 10×10 國際跳棋（50 個暗格 1–50、白先、飛王 Flying Kings、前後吃子、強制最多吃子 Majority Capture、落停底線才升王、25 步王棋和局、三次重複和局）。
- **核心檔案**：
  - `engine.js`：FMJD 10×10 規則、Zobrist Hash、FEN / PDN 編解碼、Scan Hub 51-char 盤面橋接。
  - `ai.js`：純 JS PVS + Zobrist TT + 強制吃子靜止搜尋 + L1–L6 校準（`tools/calibrate-levels.mjs`）。
  - `classics.js`：經典開局、組合戰術（棄一吃三、飛王長距離掃場、後向吃子陷阱）與殘局精選。
  - `app.js` / `style.css` / `index.html`：滿版 10×10 棋盤（桌機左欄 100% 高、手機 5 層 Flex）、評估條、賽後 3 大失誤覆盤、擺殘局、P2P 連線與 18 語系。
