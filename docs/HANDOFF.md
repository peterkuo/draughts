# International Draughts 10×10 (`draughts`) — Handoff

- **目前版本**：`v001`（MIT 輕量版）
- **發布狀態**：**本機已乾淨提交，待 GH 發布員單線建倉、推送、啟用 Pages 並投遞 `directory-queue`**。
- **硬防線驗收結果**：
  - `node tools/audit-engine.mjs`：PASS（200 局隨機 10×10 FMJD 對局 / 17,847 步不變量全過）
  - `node tools/offline.mjs`：PASS
  - `node --test tools/verify.mjs tests/draughts.test.mjs`：**25 / 25 PASS**
  - `test-profile.mjs . --require-confirmed`：PASS
  - `stability-lint.mjs . --strict`：PASS（0 error, 0 warn）
  - `stability-smoke.mjs .`：PASS（8 / 8 gates）
  - `tools/calibrate-levels.mjs`：L1–L6 單調校準＋L4–L6 確定性＋延遲檢核
- **獨立唯讀評審團 2.1 結果**：
  - Round 1：78/100（補齊 18 語 10×10 FMJD 文案、手機 5 鍵單列、`evalBtn` 啟動態與 `matchMedia` 評估條同步、移除殘留 `checkers` 檔）
  - Round 2：**PASS · 98 / 100（0 P0, 0 P1, 0 P2）**
- **本機預覽指令**：`node C:\projects\webApp\draughts\tools\preview.mjs`

## 2026-12-29 多語增量（v002）

修正網址語言優先和輪次、級別、評估選單用詞。依 R234 r2 核對 18 語入口、德語與阿語切換及已存偏好，已重建 offline.html。verify、嚴格 lint、smoke 通過。由 v001 升至 v002。僅複驗此變動及直接影響，未重評整款。

## 2026-12-29　R236 單庫驗證

以 10×10 國際跳棋規則、50 格記譜及目前 API 驗證 12 個變異、P2P 重播與非法著手。僅調整開發工具與測試，交付內容與版號不變。

## v003 回歸檢查

切桌時撤銷單人 AI，防止舊局干預新局。R252 檢查局面與控制權，保留正常單人回合。
