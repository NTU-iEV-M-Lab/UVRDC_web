# site-layout Specification

## Purpose
定義中心網站的設計系統、導覽與各頁版面結構。

## Requirements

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
內頁 SHALL 使用同一模板：頁首、頁內導覽（桌機左側目錄；關於中心為頁首下方的錨點列）、使用完整內容寬度的內文；主要內容 SHALL 預設展開或以清單直接呈現。

#### Scenario: 進入研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 不需點擊即可看到每項計畫的主持人、中心角色與摘要

### Requirement: Cross-linked content
中心簡介、教育訓練與產學合作頁 SHALL 引用既有的活動、計畫或設備資料作為具體例證；沒有資料的欄位 SHALL NOT 以推測內容填寫。

#### Scenario: 缺少成員照片
- **WHEN** 中心成員沒有照片與學經歷
- **THEN** 版面仍完整呈現姓名與身分，不出現佔位假資料

### Requirement: Navigation structure
主選單 SHALL 依序為關於中心、研究計畫、教育訓練、產學合作、最新消息與聯絡我們，不含下拉選單；中文版在 860px、英文版在 1024px 以上 SHALL 以水平列呈現。國際交流 SHALL 為最新消息的分類檢視，`/international/` 網址保留。

#### Scenario: 較窄的桌機視窗
- **WHEN** 訪客以 900px 寬的視窗瀏覽中文版
- **THEN** 主選單仍是上方水平列，不收合為選單按鈕

### Requirement: Single About page
中心簡介、組織人員、設備與平台 SHALL 合併為 `/about/` 單一頁面，以頁內錨點列導覽；`/about/people/` 與 `/about/facilities/` SHALL 保留並導向該頁對應段落。中心成員 SHALL 只列姓名與身分。

#### Scenario: 開啟舊網址
- **WHEN** 訪客開啟 `/about/people/`
- **THEN** 看到合併後的關於中心頁，並定位到中心主任段落
