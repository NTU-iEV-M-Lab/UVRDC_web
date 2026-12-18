# Tasks

## 1. 初始化 OpenSpec

- [x] 1.1 執行 `openspec init --tools claude --scope project --language zh-TW`
- [x] 1.2 在 `openspec/config.yaml` 寫入專案說明、內容治理原則、網站更新流程與 proposal/tasks 規則
- [x] 1.3 調整 `.gitignore`，讓 `.agents/skills/` 納入版本控制
- [x] 1.4 新增 `CLAUDE.md`，說明 OpenSpec 更新流程

## 2. 建立基準 specs

- [x] 2.1 依現有網站撰寫八項 capability 的 spec
- [x] 2.2 `openspec validate --strict` 通過

## 3. 驗證與交付

- [x] 3.1 確認網站程式與內容未被修改，`npm run check`、`npm test`、`npm run build` 結果不變
- [x] 3.2 開 PR，並將規格整理成私人預覽給維護者確認
- [x] 3.3 archive 本 change，產生 `openspec/specs/`
