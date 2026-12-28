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
