# Spec Delta

## ADDED Requirements

### Requirement: Design tokens
網站樣式 SHALL 只使用設計系統定義的色階、字級、圓角與間距 tokens；元件 SHALL NOT 直接寫入零散色碼。

#### Scenario: 新增區塊
- **WHEN** 維護者新增一個內容區塊
- **THEN** 使用既有的區塊標題與卡片元件即可，不需新增顏色或字級

### Requirement: Home page structure
首頁 SHALL 由主視覺與關鍵數字、最新消息、四大業務、研究計畫精選、合作洽詢五段組成；同一筆活動在首頁 SHALL 只出現一次。

#### Scenario: 瀏覽首頁
- **WHEN** 訪客由上往下瀏覽首頁
- **THEN** 不會重複看到同一筆活動，也不會看到卡片內的大片空白

### Requirement: Inner page template
所有內頁 SHALL 使用同一模板：頁首、桌機版頁內目錄、使用完整內容寬度的內文；摺疊內容 SHALL 預設展開或以清單直接呈現。

#### Scenario: 進入研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 不需點擊即可看到每項計畫的主持人、中心角色與摘要

### Requirement: Cross-linked content
中心簡介、教育訓練與產學合作頁 SHALL 引用既有的活動、計畫或設備資料作為具體例證；沒有資料的欄位 SHALL NOT 以推測內容填寫。

#### Scenario: 缺少成員照片
- **WHEN** 中心成員沒有照片與學經歷
- **THEN** 版面仍完整呈現姓名與身分，不出現佔位假資料
