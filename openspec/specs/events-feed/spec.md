# events-feed Specification

## Purpose

定義中心網站對外輸出的活動清單 events.json，讓智慧載具與機電整合實驗室網站等其他網站能同步中心活動，中心活動只需在中心網站維護一次。

## Requirements

### Requirement: Public events feed
網站建置 SHALL 在根目錄輸出 `events.json`，內容為所有已公開活動，依日期由新到舊排序。每筆活動 SHALL 包含 slug、開始日期、結束日期（可為 null）、紀錄類型（announcement 或 record）、中英標題、中英摘要、中英地點、中英活動頁的完整網址，以及活動主圖的完整網址（`image`，沒有圖片時為 null）。

#### Scenario: 實驗室網站讀取活動
- **WHEN** 實驗室網站建置時讀取中心的 `events.json`
- **THEN** 取得每個活動的中英標題、日期、活動頁網址與主圖網址

#### Scenario: 未公開活動
- **WHEN** 活動尚未公開
- **THEN** 不出現在 `events.json`
