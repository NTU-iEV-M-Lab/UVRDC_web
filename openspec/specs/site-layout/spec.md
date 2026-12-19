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
內頁 SHALL 使用同一模板：頁首、頁內導覽（桌機左側目錄；關於中心為頁首下方的錨點列）、使用完整內容寬度的內文；主要內容 SHALL 預設展開或以清單直接呈現。手機版的次要細節（如課程模組的技術重點與實作項目、超過 6 位的諮詢委員名單）MAY 預設收合，但 SHALL 可用點擊或鍵盤展開，且無 JavaScript 時 SHALL 全部顯示。

#### Scenario: 進入研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 不需點擊即可看到每項計畫的主持人、中心角色與摘要

#### Scenario: 手機開啟課程模組
- **WHEN** 訪客在手機上查看課程模組
- **THEN** 先看到模組名稱與摘要，點開即可看到技術重點與實作項目

### Requirement: Cross-linked content
中心簡介、教育訓練與產學合作頁 SHALL 引用既有的活動、計畫或設備資料作為具體例證；沒有資料的欄位 SHALL NOT 以推測內容填寫。

#### Scenario: 缺少成員照片
- **WHEN** 中心成員沒有照片與學經歷
- **THEN** 版面仍完整呈現姓名與身分，不出現佔位假資料

### Requirement: Navigation structure
主選單 SHALL 依序為關於中心、研究計畫、教育訓練、產學合作、最新消息與聯絡我們，不含下拉選單。中文版在 860px、英文版在 1024px 以上 SHALL 為單列；601px 到該寬度之間（平板、小筆電）主選單 SHALL 仍以上方橫列呈現、成為頁首第二列並可換行，SHALL NOT 收合為選單按鈕或需要左右捲動，往下捲動時品牌列 MAY 收起，但主選單 SHALL 留在畫面上。600px 以下（手機）頁首 SHALL 為單列（品牌與選單按鈕，高度不超過 72px），選單按鈕 SHALL 在頁首下方展開精簡單欄面板，列出六個主選單項目與語言切換，且 SHALL 可用再按按鈕、Esc 或點面板外收起。國際交流 SHALL 為最新消息的分類檢視，`/international/` 網址保留。

#### Scenario: 較窄的桌機視窗
- **WHEN** 訪客以 900px 寬的視窗瀏覽中文版
- **THEN** 主選單仍是上方水平列，不收合為選單按鈕

#### Scenario: 平板瀏覽
- **WHEN** 訪客以 768 px 寬開啟首頁
- **THEN** 主選單是品牌下方的橫列，六個項目直接可見；往下捲時品牌列收起、主選單留著

#### Scenario: 手機開啟選單
- **WHEN** 訪客以 390 px 寬開啟首頁並按下選單按鈕
- **THEN** 頁首只有一列，頁首下方展開單欄面板，列出六個項目與語言切換；點選項目後前往該頁並收起面板

### Requirement: Single About page
中心簡介、組織人員、設備與平台 SHALL 合併為 `/about/` 單一頁面，以頁內錨點列導覽；`/about/people/` 與 `/about/facilities/` SHALL 保留並導向該頁對應段落。中心成員 SHALL 只列姓名與身分。

#### Scenario: 開啟舊網址
- **WHEN** 訪客開啟 `/about/people/`
- **THEN** 看到合併後的關於中心頁，並定位到中心主任段落

### Requirement: Mobile type scale
700 px 以下，字級 SHALL 以 390 px 為基準、隨寬度等比縮放（內文約 16 px），任何可見文字 SHALL NOT 小於 14 px。

#### Scenario: 390 px 閱讀內頁
- **WHEN** 訪客以 390 px 寬閱讀教育訓練頁
- **THEN** 內文約 16 px、頁面標題約 26 px、段落標題約 21 px

### Requirement: Sticky in-page navigation on mobile
內頁的頁內目錄在手機 SHALL 於捲動時固定在頁首下方並標示目前章節。

#### Scenario: 讀到頁面中段
- **WHEN** 訪客在手機上捲到頁面中段
- **THEN** 頁內目錄緊貼頁首下方，且目前章節被標示

### Requirement: Compact, stacked content on mobile
手機上活動列表 SHALL 以小縮圖搭配標題與日期的精簡列呈現；卡片與照片 SHALL 直排、全寬，不使用左右滑動；長名單 MAY 先列部分並提供「顯示全部」，無 JavaScript 時 SHALL 全部列出。

#### Scenario: 手機瀏覽關於中心
- **WHEN** 訪客在手機上查看諮詢委員
- **THEN** 先看到 6 位委員與「顯示全部」按鈕，點開後列出完整名單
