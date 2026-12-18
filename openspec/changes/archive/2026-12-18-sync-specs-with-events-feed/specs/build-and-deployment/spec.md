## MODIFIED Requirements

### Requirement: 產物檢查
建置產物 SHALL 只包含已登錄的路由頁、404 頁、已選定的素材、建置產生的 JS／CSS、`robots.txt`、`sitemap.xml`、活動清單 `events.json`、第三方授權檔與已登錄的驗證檔；站內連結與資源 MUST 存在，且產物 MUST 不含非公開資訊或已撤下的研究連結。

#### Scenario: 多出檔案
- **WHEN** `dist/` 出現未登錄的 HTML 或素材
- **THEN** 建置失敗並列出不允許的檔案
