# Design

## Context

本次只建立規格，不改網站。規格內容取自 README、`content/types.ts`、`scripts/`（content、localize、dist、metadata、build）、`src/lib/` 的路由與統計邏輯，以及 `tests/` 的單元與瀏覽器測試。

## Decisions

- **以一個 change 建立基準，再 archive**：用 ADDED Requirements 描述現況，archive 後寫入 `openspec/specs/`。之後的變更都以 MODIFIED/ADDED/REMOVED 對照這份基準。
- **規格使用繁體中文**：`config.yaml` 設定 `Language: zh-TW`，結構標題與 SHALL/MUST 保留英文，讓 `openspec validate` 能正常判讀。
- **Skills 放在專案內**：skills 放在 `.agents/skills/`，並以相對連結放進 `.claude/skills/`，任何電腦或雲端的 Claude 工作階段 clone 後即可使用 `/openspec-propose` 等指令。
- **只寫可觀察的行為與規則**：活動篇數、委員人數等數字屬於內容，會經常變動，不寫進規格；測試中的數字仍由測試維護。

## Risks / Trade-offs

- 基準規格是依程式碼與文件整理，若與中心的實際期望不符，之後以 change 修正。
