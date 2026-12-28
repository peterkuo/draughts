# International Draughts 10×10 (`draughts`) — Project Knowledge

## 🎯 願景、憲法與真人原話
- 使用者拍板「**三版對齊全系列。記得棋類憲法。棋盤盡量滿版，棋力要校準**」：
  1. `draughts`（MIT，純 JS 輕量秒開版，L1–L6 嚴格校準）
  2. `draughts-master`（GPL-3.0，搭載 Scan 3.1 WASM 世界冠軍級引擎）
  3. `draughts-brilliant`（GPL-3.0，基於 `draughts-master` 加上完整妙手大師體驗）

## 💡 給人看的技術真相與決策依據
- 採用 FMJD 標準 1–50 暗格編號與 `W:W...:B...` FEN 格式，並於 `engine.js` 內建 `toHubPosition()`（51 字元 Scan Hub 協定），讓 `draughts-master` 可無縫對接 Scan 3.1 WASM。
- 桌機左欄 `.board-stage` 採 `overflow: visible; padding-inline-start: 16px;` 與極簡外框（`PAD = 10`, `CELL = 50`, `viewBox="0 0 520 520"`），讓 10×10 棋盤盡量滿版且 `#evalBar` 零裁切。

## ⭐ 核心決策與踩坑解法
- 強制最多吃子（Majority Capture）在靜止搜尋（`quiesce`）中不可 stand-pat，必須強制展開所有最大吃子分支，否則 AI 會嚴重誤判組合棄子。
- `tools/calibrate-levels.mjs` 驗證 L1–L6 單調勝率階梯、L4–L6 確定性與 P95 延遲。

## 📥 近期收件區
- 初版 `v001` 建置中，待硬防線、校準與獨立唯讀評審團 2.1 驗收完成後補錄最終分數與 commit hash。
