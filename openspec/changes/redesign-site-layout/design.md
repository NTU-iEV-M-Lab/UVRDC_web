# Design: 中心網站版面重新設計

本文件是實作的唯一設計依據。原則：**少即是多、一致優先、只呈現真實資料**。

## 1. 設計 tokens（定義於 `src/styles/tokens.css` 的 `:root`）

元件樣式只能使用下列變數；除 tokens 檔外，CSS 不得出現 `#` 色碼（`transparent`、`currentColor`、`color-mix()` 以 tokens 為來源可用）。

顏色
- `--c-ink:#10202f`（主要文字、深色區塊底色共用同一深藍黑）
- `--c-ink-2:#1b3147`（深色區塊上的卡片／分隔）
- `--c-text:#1c2b3a`、`--c-muted:#4a5f72`（淺底上須達 WCAG AA 4.5:1）
- `--c-line:#d9e2ea`、`--c-surface:#f4f7fa`、`--c-bg:#ffffff`
- `--c-primary:#0f5fa6`、`--c-primary-strong:#0b4a83`（hover）、`--c-primary-soft:#e8f1f9`
- `--c-accent:#5cc8e8`（只用在深色底上的強調與焦點）
- `--c-on-dark:#f5f9fc`、`--c-on-dark-muted:#b6c6d4`

字級（rem；內文不得小於 `--fs-sm`）
- `--fs-sm:.875`、`--fs-base:1`、`--fs-md:1.125`、`--fs-lg:1.375`、`--fs-xl:1.75`、`--fs-2xl:2.25`、`--fs-display:clamp(2.25rem,4.2vw,3.5rem)`
- 內文 `--fs-base`、行高 1.8；標題行高 1.35；字重只用 400／600。中文標題不加負字距。
- 用途：h1=`2xl`（首頁主視覺用 `display`）、區塊 h2=`xl`、卡片 h3=`lg` 或 `md`、輔助資訊=`sm`。

圓角：`--r-sm:6px`（按鈕、標籤、輸入）、`--r-lg:12px`（卡片、圖片）。圓形只用於頭像。
間距：`--s-1:4px … --s-2:8 --s-3:12 --s-4:16 --s-5:24 --s-6:32 --s-7:48 --s-8:72 --s-9:96`。區塊上下留白桌機 `--s-9`、手機 `--s-8` 的 64px 版（≤600px 用 56–64px）。
容器：`.container` 寬 `min(1200px,100% - 48px)`（手機 `100% - 40px`）。
陰影：不用陰影；以 1px 邊線與底色區分層次。
動態：只保留 hover／focus 的顏色轉場（≤200ms）；移除捲動進場動畫與裝飾性圓環、軌道圖、座標文字等裝飾。

## 2. 共用元件（每種只有一種樣式）

- **SectionHeading**：小標籤（`--fs-sm`、`--c-primary`、字重 600、**使用當前語言文字**，不再固定英文、無前置橫線）＋ h2 ＋ 選填說明 ＋ 選填右側「查看全部」連結。
- **Card**：白底、1px `--c-line`、`--r-lg`、內距 `--s-5`；可點卡片 hover 時邊線變 `--c-primary`。不使用彩色上緣線、不強制等高留白（grid 用 `align-items:start`，或內容自然等高）。
- **Tag**：`--fs-sm`、`--c-primary-soft` 底、`--r-sm`。
- **Button**：primary（`--c-primary` 底白字）、outline、text link（帶箭頭）三種。
- **EventRow**（活動列，全站共用）：左側縮圖（16:10、`--r-lg`、`object-fit:cover`；沒有 `image` 時用既有 TopicGraphic 簡化版），右側：meta 列（日期・形式・地區・狀態標籤）、標題（h3）、兩行摘要、中心角色標籤。整列可點。手機改為上圖下文。
- **StatList**：一列 3–5 個數字＋說明（`dl`），數字 `--fs-2xl`。
- **PageHeader**：麵包屑、小標籤、h1、說明；選填右側圖片（桌機佔 5/12，手機在下方）。底色 `--c-surface`，無裝飾圓環。
- **PageBody**：桌機 ≥1024px 為兩欄：左 220px sticky 頁內目錄（列出本頁各 `section[id]` 的 h2，`nav aria-label=本頁目錄`，目前區塊以 IntersectionObserver 標示 `aria-current`，無 JS 時仍是可用的錨點清單）＋右側內容欄（用滿剩餘寬度，段落文字最大行寬 46em，卡片格線用滿欄寬）。<1024px 目錄改為 PageHeader 下方可橫向捲動的錨點列。關於中心不使用 PageBody（見下方 AboutNav）。
- **AboutNav**（`AboutAnchors`，關於中心單頁）：PageHeader 下方一條全寬錨點列（各區塊文字連結 `#id`，無 JS 時即為一般頁內連結）；所有寬度皆 sticky 於頁首下方，`html` 對應加大 `scroll-padding-top`，跳到錨點時標題不被遮住；IntersectionObserver 以「頂端已越過頁首＋錨點列下緣的最後一個區塊」為目前區塊，加底線與 `aria-current="location"`；窄螢幕可橫向捲動，尚有隱藏項目時右緣漸隱，目前連結自動捲入可見範圍。其後為全寬區塊，`--c-bg`／`--c-surface` 交替，各 `section[id]` 內以 `.container` 放 h2 與內容（段落仍限 46em）。
- **CTA band**（合作洽詢）：深色底、一句話＋按鈕，全站頁尾前共用。
- 編號「01／02」只用在**有順序的步驟**（合作程序、驗證階段），其餘清單不編號。

## 3. 頁首與導覽

- 單層頁首（移除上方 utility bar）：左品牌；中主選單；右語言切換＋「聯絡我們」按鈕。深色底 `--c-ink`，高度 72px（手機 64px），sticky。
- 主選單順序：關於中心（單一連結，無下拉子選單）、研究計畫（`/collaboration/projects/`）、教育訓練、產學合作、最新消息、（按鈕）聯絡我們。
- 「國際交流」不在主選單與頁尾導覽。`/news/` 與 `/international/` 為同一個清單元件的兩個檢視，位於 `/international/` 時主選單的「最新消息」顯示為目前項目。
- 水平主選單保留至 860px（中文）／1024px（英文，標籤較長）；860–1179px 縮小間距、品牌標誌與字級（中文 <960px、英文 <1100px 選單字級 `--fs-sm`；英文 1024–1279px 品牌省略大學列，名稱分三行）。低於此寬度改用對話框選單。
- 手機選單：首頁、關於中心、研究計畫、教育訓練、產學合作、最新消息、聯絡我們（共 7 個頂層入口）。
- 頁尾：品牌＋一句定位、網站導覽（同主選單）、相關連結（維持 `related-links.ts`）、聯絡信箱、版權列。NTU 連結移到頁尾。

## 4. 各頁結構

所有數字、清單都從 `data`（`@public-content`）計算，不寫死；沒有資料的欄位不顯示、不虛構。

### 首頁 `/`（五段，同一筆活動只出現一次）
1. **主視覺**（深色底）：左：h1（沿用現有標題文字）、中心全名、說明、兩個動作（「最新消息」→`/news/`、「認識中心」→`/about/`）；右：`event-forum-2024-main.webp` 照片含一行圖說。下方緊接 **StatList**：成立年（`institution.foundingYear`）、合作學院數（`colleges.length`）、主辦／共同籌辦活動數與交流紀錄數（沿用 `summarizeCenterAction`，保留 `data-impact="organized|records|years"` 與統計範圍說明）、研究計畫數（`projects.length`）。
2. **最新消息**：最新 1 筆大卡（大圖＋標題＋摘要）＋其後 3 筆 EventRow 精簡版；右上「所有最新消息」。
3. **四大業務**：`missions` 四張 Card（lucide 圖示、標題、說明、連結到對應頁）。
4. **研究計畫**：依日期最新 3 項（標題、主持人、中心角色、狀態 Tag）＋「所有研究計畫」。
5. **CTA band**：跨院合作平台（三院名稱）＋合作洽詢按鈕。
移除：CenterAction 四張故事卡、國際交流 bento、深色任務區、教育預告區、hero 底部標語列。

### 關於中心 `/about/`（單頁）
三頁內容合併為一頁，以頁內錨點導覽；文字精簡、不重複，不放「前往其他頁」的連結面板。PageHeader（h1「關於中心」＋一句說明，無右圖）＋AboutNav 錨點列。全寬區塊依序（桌機上下留白 56px）：
1. `#overview` 中心簡介：左欄 `institution.intro` 大字主張句＋至多兩段短文（`institution.description` 與成立段落），右欄 `event-forum-2024-main.webp`（16:9）與圖說；其下緊接 StatList（不另設標題）：成立年、合作學院數（三院名稱為說明）、現任諮詢委員數、研究計畫數、交流與議程紀錄數（`summarizeCenterAction`，附年份範圍），皆由資料計算，保留統計範圍說明。
2. `#mission` 核心業務（surface）：四欄無框（圖示、標題、說明取第一句、文字連結），欄間細線；手機改為上下排列。應用研究連到 `/about/#facilities`。
3. `#director` 中心主任：左 220px 照片（圖片來源）、右側姓名＋英文名、職稱與單位、學歷一行、專長 Tag、經歷重點；背景段落、兩段經歷與外部連結收在同欄下方一個預設關閉的 `details`「完整學經歷」。
4. `#organization` 組織與成員（surface）：兩欄。左：h3 組織架構，三步驟由上而下（跨院基礎→諮詢與監督→業務推動）、一句說明與設置辦法連結；右：`#center-members` h3 中心成員，簡單清單（姓名｜身分；使用者指示：不放照片、學經歷，也不預留空位或假頭像）。保留 `data-team-member`、`data-person-name`。
5. `#advisory-committee` 諮詢委員：一句說明＋`<table>`（姓名 `th scope=row`｜單位與職稱｜備註：當然委員或任期），列高精簡；手機每列改為堆疊區塊；任期已屆委員維持 `details` 收合並使用同一表格。保留 `data-member`。
6. `#facilities` 設備與平台（surface）：`facilities.description` 一句＋研究範疇 Tag；`#vehicle-platforms` 三張等寬卡片（16:9 圖框、`contain`、類型 Tag、標題、一句說明，保留 `data-platform`；手機改為左小圖右文字）；`#equipment-avl` 沿用同一三欄格線：說明欄（h3、一句說明、洽詢連結）＋兩張 AVL 照片並排含圖說，其下三欄無框特點（h4＋一句）。四旋翼直式照片不放在此頁。
7. `#timeline` 發展歷程：桌機每個年份一欄（含成立年），活動多的年份跨兩欄（每欄至多 4 筆，依日期由上而下再換欄）；<1180px 依年份上下排列，年份內用自動欄格線。

舊網址 `/about/people/`、`/about/facilities/` 保留為路由（42 條路徑不變、各自標題與 canonical），呈現同一頁；有 JS 時立即 `location.replace` 到 `/about/#director`／`/about/#facilities`（保留 base 與語言；網址片段若是本頁既有錨點則沿用，`#research-foundation` 對應 `#facilities`），見 `aboutAliasTarget`。

### 研究計畫 `/collaboration/projects/`
PageHeader 下 StatList（計畫總數、執行中／已完成數、文件年份範圍）。兩組（`#collaborative-projects`、`#wu-projects`）各為**全部展開**的清單 Card：狀態 Tag、標題、文件日期、`dl`（主持人、中心角色、執行期間）、摘要、公開資料連結。保留 `data-project`。麵包屑上層改為首頁（研究計畫已是頂層項目）。

### 教育訓練 `/education/`
PageHeader 右圖與區塊配圖只用專案既有圖片（使用者指示），例如 `assets/facility-uav.webp`（室內四旋翼實驗）、`assets/event-tdth.webp`（黑客松合影）；圖說沿用 media 既有文字，不得把圖片描述成課程實況。
`#tracks` 雙軌（兩張 Card）；`#modules` 六個課程模組**全部展開**（每張 Card：標題、說明、技術重點清單、實作項目）；`#validation` 分階段實作與驗證（有序步驟）＋專題文件；`#related` 相關活動：EventRow 列出 slug 為 `taiwan-defense-tech-hackathon-2026`、`fu-kuo-chang-structures-that-feel-2026`、`university-of-guam-exchange-2026` 的活動（找不到的略過；全部找不到則整段不顯示）。

### 產學合作 `/collaboration/`
PageHeader 右圖用既有活動照片（例如 `assets/event-uav-aam-2026-discussion.webp`）。
`#scope` 合作範圍（`collaborations` 三張 Card＋Tag）；`#process` 合作程序（四步驟）；`#projects` 研究計畫摘要（全部計畫的精簡清單：標題＋中心角色，連到研究計畫頁）；`#related` 相關活動（`taiwan-us-uas-supply-chain-workshop-2025`、`taiwan-us-uav-aam-roundtable-2026`、`taiwan-us-ai-semiconductor-roundtable-2026`）；`#prepare` 洽詢應備資訊。

### 最新消息 `/news/` 與 `/international/`
同一元件。PageHeader 標題：`/news/`「最新消息與活動紀錄」、`/international/`「國際交流」（說明用現有國際交流簡介文字濃縮為一段）。
篩選列第一排為**連結**（無 JS 可用）：「全部」→`/news/`、「國際交流」→`/international/`，目前檢視 `aria-current="page"`；第二排為年份按鈕（`aria-pressed`，客戶端篩選；含「全部年份」）。顯示筆數（`aria-live`）。清單依年份分組（h2 年份），每筆用 EventRow；空結果顯示既有 Empty 元件並可重設。
移除地球軌道圖與 `.exchange-card`。

### 活動內頁 `/news/<slug>/`
PageHeader（標題、摘要、形式標籤）；主圖；PageBody 左側目錄（現有文章目錄）＋「本次交流重點」；內容：基本資料 `dl`（日期、地點、中心角色、主辦與合作單位）、各段落（移除 01／02 編號）、議程、延伸閱讀、影像（格線）。返回連結一律指向 `/news/`。

### 聯絡我們 `/contact/`
不預留地址、電話空位。
`#inquiry` 聯絡方式 Card（email／電話／地址／網址皆依 `data.contact` 有值才顯示）＋合作洽詢項目；`#prepare` 應備資訊；`#faq` 常見問題**直接展開**為問答清單（不用 `details`）。

### 404
維持簡單置中版面。

## 5. 工程約束

- 維持 SSR＋hydration、`withBase`／`languagePath`、中英文雙語：所有新 UI 字串經 `t()`，並在 `content/en/messages.json` 補英文；英文版不得出現中文 UI 字串。
- 不修改 `content/catalog.ts` 的活動、計畫、人員資料，不修改 `scripts/build.ts`、`scripts/dist.ts`、`tests/dist.test.ts`（另一個 PR 正在修改，避免衝突）。路徑清單與數量（42）不變。
- 程式拆分：`src/App.tsx` 只留 context、路由與外框；頁面放 `src/pages/*.tsx`，共用元件放 `src/components/*.tsx`；樣式為 `src/styles/tokens.css`、`base.css`、`components.css`，以及每頁一個 `src/styles/pages/<page>.css`。舊的 `src/styles.css`、`src/experience.css` 內容在遷移完成後刪除，不保留未使用的規則。
- 無障礙：維持 skip link、單一 h1、標題層級連續、焦點樣式、axe 檢查通過、觸控目標 ≥44px、手機 360px 無水平捲動。
- 測試：`npm run check`、`npm test`、`npm run build`、`npm run test:browser` 全數通過。瀏覽器測試中檢查舊版面結構（舊 class、舊導覽數量、摺疊互動）的斷言依新設計改寫，但保留其驗證意圖（路徑可達、雙語、a11y、無水平捲動、資料完整呈現）；不得用 skip 或刪除整個測試來通過。
