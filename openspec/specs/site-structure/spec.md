# site-structure Specification

## Purpose

定義中心網站的雙語路由、主要頁面與子頁、導覽選單、語言切換、網站子路徑與找不到頁面時的處理，讓每個公開內容都有穩定可直連的網址。

## Requirements

### Requirement: 雙語路由
網站 SHALL 以繁體中文為預設語言放在網站根路徑，英文版放在 `/en/` 之下；每個中文內容頁都 MUST 有對應的英文頁面，且共用同一個 slug。

#### Scenario: 開啟英文對應頁
- **WHEN** 訪客開啟 `/news/<slug>/` 對應的 `/en/news/<slug>/`
- **THEN** 網站顯示同一筆活動的英文內容，`<html lang>` 為 `en`

### Requirement: 主要頁面與子頁
網站 SHALL 提供七個主要頁面：首頁、關於中心（`/about/`）、教育訓練（`/education/`）、產學合作（`/collaboration/`）、國際交流（`/international/`）、最新消息（`/news/`）、聯絡我們（`/contact/`）；並提供組織人員（`/about/people/`）、設備與平台（`/about/facilities/`）、研究計畫（`/collaboration/projects/`）及每筆已發布活動的詳細頁（`/news/<slug>/`）。

#### Scenario: 直連與重新整理
- **WHEN** 訪客直接開啟或重新整理任一公開網址
- **THEN** 伺服器回應 200，頁面有唯一的 `main h1` 與靜態正文

### Requirement: 導覽選單
每個頁面 SHALL 顯示七個主要頁面的導覽，並標示目前所在的區段；關於中心 MUST 提供三個子頁的子選單，手機版選單 MUST 可折疊並以鍵盤操作。

#### Scenario: 標示目前區段
- **WHEN** 訪客瀏覽某筆活動詳細頁
- **THEN** 導覽將「最新消息」標示為目前區段

### Requirement: 語言切換保留同一頁
語言切換 SHALL 開啟同一頁面的另一種語言版本，並保留網址中的片段（`#...`）。

#### Scenario: 帶片段切換
- **WHEN** 訪客在 `/about/people/#advisory-committee` 切換為英文
- **THEN** 網站開啟 `/en/about/people/#advisory-committee`

### Requirement: 舊錨點轉向子頁
關於中心頁的舊錨點 SHALL 轉向對應子頁：人員相關錨點（`#director`、`#organization`、`#advisory-committee`、`#center-members`）轉到組織人員頁，設備相關錨點（`#research-foundation`、`#vehicle-platforms`、`#equipment-avl`）轉到設備與平台頁。

#### Scenario: 舊連結
- **WHEN** 訪客開啟 `/about/#advisory-committee`
- **THEN** 網站帶往 `/about/people/#advisory-committee`

### Requirement: 網站子路徑
網站 SHALL 能部署在網站根目錄（`/`）或子路徑（例如 `/UVRDC_web/`）；所有站內連結與資源 MUST 帶上相同的 base，不得連到 base 以外的站內位置。

#### Scenario: 子路徑部署
- **WHEN** 以 `BASE_PATH=/UVRDC_web/` 建置
- **THEN** 所有站內連結都以 `/UVRDC_web/` 開頭且目標檔案存在

### Requirement: 找不到頁面與已撤下的路徑
未知網址與已撤下的路徑（包含舊的 `/research/` 研究頁及已撤下的活動）SHALL 回應 404，並依網址語言顯示中文或英文的找不到頁面與返回首頁連結。

#### Scenario: 英文未知網址
- **WHEN** 訪客開啟 `/en/missing-page/`
- **THEN** 網站回應 404 並顯示「Page not found」

#### Scenario: 已撤下的研究頁
- **WHEN** 訪客開啟 `/research/`
- **THEN** 網站回應 404 並提供返回首頁的連結
