# build-and-deployment Specification

## Purpose

定義中心網站的驗證指令、建置產物檢查、持續整合與 GitHub Pages 發布流程，以及修改網站時從規格、分支、私人預覽到合併的步驟。

## Requirements

### Requirement: 驗證指令
專案 SHALL 使用 Node.js 24，並提供 `npm run check`（內容準備與型別檢查）、`npm test`（單元測試）、`npm run build`（靜態建置與產物檢查）與 `npm run test:browser`（瀏覽器測試）；任一項失敗 MUST 視為不可發布。

#### Scenario: 本機驗證
- **WHEN** 維護者依序執行四個驗證指令
- **THEN** 全部通過才可開 PR 請求合併

### Requirement: 產物檢查
建置產物 SHALL 只包含已登錄的路由頁、404 頁、已選定的素材、建置產生的 JS／CSS、`robots.txt`、`sitemap.xml`、活動清單 `events.json`、第三方授權檔與已登錄的驗證檔；站內連結與資源 MUST 存在，且產物 MUST 不含非公開資訊或已撤下的研究連結。

#### Scenario: 多出檔案
- **WHEN** `dist/` 出現未登錄的 HTML 或素材
- **THEN** 建置失敗並列出不允許的檔案

### Requirement: 持續整合
每次 push 與 PR SHALL 在 GitHub Actions 以 `/` 與 `/UVRDC_web/` 兩種 base、預覽模式執行完整驗證。

#### Scenario: 開 PR
- **WHEN** 維護者開 PR
- **THEN** 兩種 base 的驗證都會執行並回報結果

### Requirement: 正式發布
推送到 main 後，GitHub Actions SHALL 讀取實際的 Pages 網址與子路徑，以正式模式完成驗證、建置與瀏覽器檢查，並只上傳 `dist/` 發布到 GitHub Pages。

#### Scenario: 合併 PR
- **WHEN** PR 合併到 main
- **THEN** 正式網站在驗證通過後更新

### Requirement: 先寫規格再實作
每次會改變網站行為、內容規則或頁面結構的修改 SHALL 先建立 OpenSpec change（proposal、spec delta、tasks），實作完成並合併後 MUST archive 該 change，讓 `openspec/specs/` 反映最新狀態。

#### Scenario: 新增活動類型
- **WHEN** 維護者要新增一種活動紀錄類型
- **THEN** 先以 change 修改 news-and-events 的需求，再實作，完成後 archive

### Requirement: 分支、私人預覽與確認後合併
所有修改 SHALL 在 main 以外的分支進行並開 PR；改過的頁面 MUST 先建置成只有維護者看得到的私人預覽，維護者明確確認後才合併。

#### Scenario: 尚未確認
- **WHEN** PR 已開好但維護者還沒確認預覽
- **THEN** PR 維持開啟，不合併
