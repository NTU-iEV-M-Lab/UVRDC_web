# Proposal

## Why

中心網站改用 OpenSpec（spec-driven）開發與管理。導入前網站的規則分散在 README、內容驗證程式與測試裡，沒有一份可以對照的規格。之後每次修改都要先寫 change proposal 與 spec delta，因此需要先把「目前網站已經做到的事」整理成基準 specs，後續的變更才有東西可以比對。

## What Changes

- 初始化 OpenSpec（`openspec/config.yaml`、專案內的 OpenSpec skills），並把專案說明、內容治理原則與網站更新流程寫進 `config.yaml` 的 `context`。
- 依照現有網站、內容驗證（`scripts/content.ts`、`scripts/localize.ts`、`scripts/dist.ts`）與測試整理八項基準 capability 的 specs，只描述現況。
- `.gitignore` 不再忽略 `.agents/`，讓 OpenSpec skills 納入版本控制；改為忽略 `.claude/settings.local.json`。

不在本次範圍：任何頁面、內容、樣式、測試或部署流程的修改。

## Capabilities

### New Capabilities
- `site-structure`: 雙語路由、主要頁面與子頁、導覽、語言切換、子路徑與 404。
- `content-governance`: 內容來源、公開欄位投影、草稿與受限資訊的排除、素材登錄。
- `news-and-events`: 活動與消息的欄位、日期、類型、排序、篩選與詳細頁。
- `center-profile`: 中心簡介、組織人員、諮詢委員、設備、研究計畫與首頁實績統計。
- `localization`: 英文翻譯的完整性與中英結構一致。
- `seo-and-metadata`: 標題、描述、canonical、hreflang、sitemap、robots 與搜尋引擎驗證檔。
- `accessibility-and-responsive`: 無障礙、字級、響應式版面、降低動畫與無 JavaScript 閱讀。
- `build-and-deployment`: 驗證指令、產物檢查、CI 與 GitHub Pages 發布流程。

### Modified Capabilities
（無）

## Impact

- 新增：`openspec/`、`.agents/skills/`、`.claude/skills/`（連結到 `.agents/skills/`）、`CLAUDE.md`。
- 修改：`.gitignore`。
- 網站程式、內容、建置產物與 GitHub Actions 不受影響。
