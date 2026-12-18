# Change: 輸出中心活動清單供實驗室網站同步

## Why
李綱教授是中心主任，也主持智慧載具與機電整合實驗室。使用者希望實驗室網站的活動與中心網站連動，只在中心網站維護一次。

## What Changes
- 建置時在網站根目錄輸出 `events.json`，列出所有已公開活動的 slug、日期、類型、中英標題、摘要、地點與中英活動頁網址，依日期由新到舊排序。
- 產物檢查允許 `events.json`。

## Impact
- Affected specs: `events-feed`
- Affected code: `scripts/events-feed.ts`、`scripts/build.ts`、`scripts/dist.ts`、`tests/dist.test.ts`
