# 國立臺灣大學無人載具研發設計中心

繁體中文與英文靜態網站（React、TypeScript、Vite 預先算繪，Tailwind CSS、Radix UI 與 Lucide）。中英各21頁，共42個內容頁與兩個404頁：首頁、關於中心（單頁；/about/people/、/about/facilities/ 為舊網址，呈現同一頁並轉到對應錨點）、研究計畫、教育訓練、產學合作、最新消息（含國際交流檢視）、聯絡我們，以及各活動內頁。

主選單依序為關於中心（單一連結，無下拉）、研究計畫（/collaboration/projects/）、教育訓練、產學合作、最新消息，右側為語言切換與「聯絡我們」。水平主選單在中文版寬度 860px 以上、英文版 1024px 以上顯示，較窄時改為選單按鈕。/international/ 是最新消息清單的國際交流檢視，不列入主選單與頁尾導覽。

## 程式與樣式位置

- src/App.tsx：網站內容、路由與外框（頁首、主要內容、合作洽詢區塊、頁尾）。
- src/pages/*.tsx：各頁內容；src/components/*.tsx：共用元件（PageHeader、PageBody 頁內目錄、AboutNav 關於中心頁內錨點列、Card、Tag、StepList、EventRow、StatList、Media 等，每個檔案開頭有用法說明）。關於中心為單一頁：全寬區塊加 sticky 錨點列，不使用 PageBody 頁內目錄。
- src/styles/tokens.css 定義顏色、字級、間距等 tokens，是唯一可出現色碼的檔案；base.css、components.css 為共用樣式，src/styles/pages/<頁面>.css 為各頁樣式。
- src/styles/mobile.css 為窄螢幕層（最後載入）：平板與小筆電（601px 到 860px，英文到 1024px）導覽改為頁首第二列並可換行，手機（600px 以下）為單列頁首加選單按鈕，700px 以下套用以 390px 為基準的等比字級與手機版面；桌機不受影響。
- 設計依據見 openspec/changes/archive/2026-12-18-redesign-site-layout/design.md，現行規格見 openspec/specs/site-layout/spec.md。

## 開發與驗證

使用 Node.js 24，在專案目錄執行：

```sh
npm ci
npm run check
npm test
npm run build
npm run preview
```

預覽網址為 http://localhost:4173/ 。Windows PowerShell 若阻擋 npm.ps1，請改用 npm.cmd。瀏覽器測試先執行 `npx playwright install chromium`，再執行 `npm run test:browser`；測試會自行啟動預覽伺服器。

## GitHub Pages

發布儲存庫： https://github.com/NTU-iEV-M-Lab/UVRDC_web

在儲存庫 Settings → Pages → Build and deployment，將 Source 設為 GitHub Actions。主分支 main 的推送會執行 Publish GitHub Pages；也可於 Actions 手動執行。工作流程讀取實際 Pages 網址，自動設定子路徑，通過型別、內容、單元測試、建置及瀏覽器檢查後，僅部署 dist。首次發布結果以 Actions 與 Pages 顯示的網址為準。

正式模式會提供可索引的靜態正文、各頁canonical、語言關聯與sitemap.xml；預覽及404維持noindex。上線後可在Google Search Console驗證正式網站並提交網站地圖，Google自行決定收錄與排名。若首次推送時尚未設定Pages Source，先完成上述設定，再重新執行發布工作流程。

Search Console採HTML檔案驗證，指定檔案位於public/google2d29a02616a73239.html，發布後可由網站根目錄直接讀取。content/site-verification.json列出允許的驗證檔，建置會核對內容並拒絕未選定HTML。請持續保留此檔以維持驗證有效。

各語言頁面的og:site_name採中心正式名稱。Google搜尋結果的網站名稱由Google自動決定，且目前只支援網域或子網域層級，無法為/UVRDC_web/子目錄獨立指定網站名稱。此設定提供名稱提示，不保證搜尋結果會採用；若中心改用專屬網域或子網域，應再依Google官方網站名稱指引設定根首頁。

## 內容維護

繁中公開內容在 content/catalog.ts，素材清單在 content/media.json。英文中心與活動翻譯在 content/en，介面字串在 content/en/messages.json。相關連結在 content/related-links.ts。新增活動時提供唯一slug、日期、角色、來源識別、完整正文及英文翻譯，並通過建置檢查。

研究計畫位於 /collaboration/projects/，每項必須提供中心角色 centerRole 及對應掛名依據 centerSourceId；教授或實驗室主持的其他計畫不會自動視為中心計畫。英文計畫內容位於 content/en/projects.ts。報告日期與執行期間分欄維護，原始評鑑及行政資料不隨站發布。

諮詢委員以 appointment: ex-officio 識別當然委員，三院院長與其餘現列委員呈現於同一份表格並直接展開，不區分召集人職務；任期已屆委員收於名單下方的摺疊紀錄。中心成員依中心指示只列姓名與身分（role 有值才顯示），不呈現照片與學經歷，也不預留空位。

僅知月份的活動可使用 YYYY-MM，畫面及時間標記保留月份精度；recordType: announcement 用於行程預告，保持預告標示並排除於已完成活動統計，待成行與內容確認後再更新。

本儲存庫只收錄選定的公開內容與素材。原始簡報、名冊、私人聯繫資料、來源檔案位置及內部編輯紀錄不收錄；來源識別與完整編輯依據由維護者另行保存。

公開聯絡信箱： kangli@ntu.edu.tw

第三方授權見 public/THIRD_PARTY_NOTICES.txt。

2026年12月3–4日國際實體人工智慧與機器人研討會已加入 /news/international-physical-ai-robotics-symposium-2026/ 及英文對應頁，並列於首頁、最新消息與國際交流。依V.1.8議程整理李綱主任演講與座談、14項重點議程及2張選定議程圖，類型維持announcement，不計入已完成實績。
