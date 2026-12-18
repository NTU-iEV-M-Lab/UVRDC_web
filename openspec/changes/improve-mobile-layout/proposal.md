# Change: 改善中心網站手機版版面

## Why
使用者反映手機版「很醜」。以全站改版（redesign-site-layout）為基礎，於 390 px 寬逐頁截圖檢查：版面沒有溢出，但
- 頁面過長：教育訓練約 10,200 px、產學合作 8,400 px、最新消息 7,000 px、首頁 6,300 px。桌機多欄卡片在手機全部變單欄並全部展開。
- 卡片佔空間：首頁四大業務每張約 320 px；最新消息每則一張滿版大圖。
- 頁內目錄不固定：捲動後消失，無法得知所在章節；超出寬度時沒有可橫向捲動的提示。
- 留白偏大：區塊上下 60 px、卡片內距 24 px，一屏可見內容少。

## What Changes
- 新增手機樣式層 `src/styles/mobile.css`，僅在 ≤700 px 生效；不修改桌機呈現。
- 頁內目錄在手機固定於頁首下方，標示目前章節，兩側加漸層提示可橫向捲動。
- 活動列表（最新消息、首頁、內頁相關活動）在手機改為「左縮圖＋右標題日期」精簡列。
- 首頁四大業務、研究計畫精選在手機改為可左右滑的卡片列（scroll-snap），卡片只顯示標題與摘要。
- 課程模組的「技術重點／實作項目」等長內容在手機預設收合，以原生 `<details>` 呈現，桌機維持展開（修改 redesign-site-layout 的「預設展開」要求，限手機寬度）。
- 收緊手機區塊間距與卡片內距；首頁主視覺照片在手機移到標題上方並降低高度。

## Impact
- Affected specs: `site-layout`（新增手機版需求）
- Affected code: `src/styles/mobile.css`（新增）、`src/styles/index.css`、`src/components/EventRow.tsx`、`src/components/PageBody.tsx`、`src/pages/Home.tsx`、`src/pages/Education.tsx`、`tests/browser/site.spec.ts`
- 不動導覽列與「關於中心」三頁的結構（避免與進行中的全站改版 PR 衝突）；中英文同步；維持 WCAG 2.1（觸控目標 ≥ 44 px、收合內容可用鍵盤操作）。
