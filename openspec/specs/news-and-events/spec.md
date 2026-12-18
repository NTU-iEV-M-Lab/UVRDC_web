# news-and-events Specification

## Purpose

定義中心活動與消息紀錄的必要欄位、日期與類型規則，以及最新消息、國際交流與活動詳細頁的呈現方式，讓每筆交流紀錄都完整且可查證。

## Requirements

### Requirement: 活動必要欄位
每筆已發布活動 SHALL 包含題名、摘要、更新日期、活動日期、地點、主辦單位、形式、地區、中心角色、主題與分類；議程項目 MUST 有時間、題名與說明。

#### Scenario: 缺少地點
- **WHEN** 一筆已發布活動沒有填地點
- **THEN** 內容驗證失敗

### Requirement: 活動日期
活動日期與結束日期 SHALL 使用有效的 `YYYY-MM-DD`，或在只知道月份時使用 `YYYY-MM`；兩者精度 MUST 相同，結束日期 MUST 不早於開始日期。只知月份的活動在畫面與時間標記保留月份精度。

#### Scenario: 不存在的日期
- **WHEN** 活動日期為 `2026-02-30`
- **THEN** 內容驗證失敗

### Requirement: 中心參與角色與紀錄類型
每筆活動 SHALL 標示中心參與角色：主辦（host）、共同主辦／籌辦（co-organizer）、交流參與（visitor）或主任報告（speaker）；紀錄類型可為 program（依議程）或 announcement（行程預告）。其他值 MUST 使建置失敗。

#### Scenario: 預告類活動
- **WHEN** 活動標示為 announcement
- **THEN** 頁面保留預告標示，且不計入已完成活動統計

### Requirement: 完整正文
一般活動 SHALL 至少有四個正文段落區塊，行程預告至少一個；每個區塊 MUST 有標題與非空段落。

#### Scenario: 正文不足
- **WHEN** 一筆一般活動只有兩個正文區塊
- **THEN** 內容驗證失敗並指出缺少完整內文

### Requirement: 依日期排序
最新消息與國際交流 SHALL 依活動日期由新到舊排列。

#### Scenario: 新增活動
- **WHEN** 新增一筆日期最新的活動
- **THEN** 它出現在清單最前面，並自動產生中英文詳細頁

### Requirement: 篩選
國際交流頁 SHALL 提供依年份篩選，最新消息頁 SHALL 提供依分類篩選；沒有符合的內容時 MUST 顯示空狀態並提供查看全部的按鈕。

#### Scenario: 分類無結果
- **WHEN** 訪客選了一個目前沒有內容的分類
- **THEN** 頁面顯示「目前沒有符合的內容」與「查看全部內容」按鈕

### Requirement: 共用詳細頁
同一筆活動在首頁、最新消息與國際交流中 SHALL 連到同一個詳細頁網址；詳細頁 MUST 顯示完整正文、中心角色、議程與活動照片。

#### Scenario: 從國際交流開啟
- **WHEN** 訪客從國際交流點選一筆活動
- **THEN** 開啟的網址與最新消息中同一筆活動的連結相同
