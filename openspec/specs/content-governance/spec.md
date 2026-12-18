# content-governance Specification

## Purpose

定義中心網站公開內容的來源要求、欄位投影與受限資訊的排除規則，確保只有經過選定、有依據的公開資訊會進入網站與 repo。

## Requirements

### Requirement: 每筆內容都有來源
中心介紹、中心主任、設備、諮詢委員、中心成員、研究計畫、已發布活動與素材 SHALL 標示來源識別（sourceIds 或 sourceId），且來源 MUST 存在於來源清單中；缺少或錯誤的來源 MUST 使建置失敗。

#### Scenario: 缺少來源
- **WHEN** 一筆已發布活動的 sourceIds 為空
- **THEN** 內容驗證失敗並指出缺少來源

### Requirement: 只發布選定的公開欄位
建置時 SHALL 以逐欄投影的方式產生公開內容，只輸出型別中定義的公開欄位；額外欄位（例如聯絡方式、預算、內部註記、簽核、履歷路徑、編輯註記）MUST 不出現在網站與 JavaScript bundle 中。

#### Scenario: 內容含私人欄位
- **WHEN** 某位諮詢委員的資料包含 email 或地址欄位
- **THEN** 公開內容與網站輸出都不包含這些欄位

### Requirement: 草稿不公開
publicationState 為 `draft` 的活動 SHALL 不產生頁面、不列入清單與統計，且 MUST 不出現在 client bundle 中。

#### Scenario: 草稿活動
- **WHEN** 內容中有一筆草稿活動
- **THEN** 網站沒有該活動的網址，bundle 也不包含它的文字

### Requirement: 排除受限資訊
公開內容與網站輸出 SHALL 不包含 Google Drive／Docs 連結、內部來源位置、API 金鑰或機密標記；外部資源連結 MUST 使用 `https://`。

#### Scenario: 受限連結
- **WHEN** 活動資源列了 `https://drive.google.com/...` 的連結
- **THEN** 內容驗證失敗，網站不會建置

### Requirement: 未使用的來源不公開
公開內容中的來源清單 SHALL 只包含實際被公開內容引用的來源。

#### Scenario: 多餘來源
- **WHEN** 來源清單中有一筆沒有任何內容引用的來源
- **THEN** 該來源不出現在公開內容中

### Requirement: 素材登錄
網站使用的圖片 SHALL 登錄在 `content/media.json`，包含來源、說明文字、替代文字、寬高與類型，檔名 MUST 為 `assets/<小寫英數與連字號>.(png|webp|avif|svg)`；未登錄的素材 MUST 不得發布。

#### Scenario: 未登錄的照片
- **WHEN** 活動引用一張未登錄在 media.json 的照片
- **THEN** 建置失敗並指出素材未登錄

### Requirement: 唯一識別
活動 slug、成員與委員 id、研究計畫 id SHALL 使用小寫英數與連字號，且在同類中 MUST 唯一。

#### Scenario: 重複 slug
- **WHEN** 兩筆已發布活動使用相同 slug
- **THEN** 內容驗證失敗

### Requirement: 不推測資料
尚未由中心確認的資料（例如成員照片、學經歷、偏好的英文姓名）SHALL 保持空白，MUST 不以推測內容填入。

#### Scenario: 成員資料未提供
- **WHEN** 中心成員尚未提供照片與學經歷
- **THEN** 網站只顯示已確認的姓名與身分
