# Spec Delta

## ADDED Requirements

### Requirement: Mobile layout
在 700 px 以下寬度，網站 SHALL 以手機專用版面呈現，使主要頁面高度較桌機單欄堆疊版本明顯縮短，且不出現橫向溢出。

#### Scenario: 手機瀏覽教育訓練頁
- **WHEN** 訪客以 390 px 寬開啟教育訓練頁
- **THEN** 頁面高度不超過改版前（約 10,200 px）的六成，且所有內容仍可在頁內取得

### Requirement: Sticky in-page navigation on mobile
內頁的頁內目錄在手機 SHALL 於捲動時固定在頁首下方並標示目前章節；目錄超出寬度時 SHALL 提示可橫向捲動。

#### Scenario: 讀到頁面中段
- **WHEN** 訪客在手機上捲到頁面中段
- **THEN** 頁內目錄仍可見，且目前章節被標示

### Requirement: Compact event list on mobile
活動列表在手機 SHALL 以小縮圖搭配標題與日期的精簡列呈現。

#### Scenario: 手機瀏覽最新消息
- **WHEN** 訪客在手機開啟最新消息
- **THEN** 每則活動以精簡列呈現，不使用滿版大圖

## MODIFIED Requirements

### Requirement: Inner page template
所有內頁 SHALL 使用同一模板：頁首、頁內目錄、使用完整內容寬度的內文。桌機版摺疊內容 SHALL 預設展開；手機版的次要細節（如課程模組的技術重點與實作項目）MAY 預設收合，但 SHALL 可用點擊或鍵盤展開。

#### Scenario: 手機開啟課程模組
- **WHEN** 訪客在手機上查看課程模組
- **THEN** 先看到模組名稱與摘要，點開即可看到技術重點與實作項目
