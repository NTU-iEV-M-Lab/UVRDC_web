# seo-and-metadata Specification

## Purpose

定義中心網站每個頁面的標題、描述、canonical、語言關聯、sitemap、robots 與搜尋引擎驗證檔，確保正式網站可被正確收錄，預覽與 404 頁不被收錄。

## Requirements

### Requirement: 唯一標題與描述
每個頁面 SHALL 有唯一的 `<title>`、meta description 與正確的 `<html lang>`；首頁標題為中心全名，其他頁面為「頁名 | 中心簡稱」。

#### Scenario: 標題重複
- **WHEN** 兩個頁面產生相同的標題
- **THEN** 產物檢查失敗

### Requirement: 靜態正文
每個頁面 SHALL 在預先產生的 HTML 中包含唯一的 `h1` 與可讀的 `main` 正文，不需要 JavaScript 即可被搜尋引擎讀取。

#### Scenario: 停用 JavaScript 讀取
- **WHEN** 以停用 JavaScript 的方式開啟任一內容頁
- **THEN** 頁面顯示標題與正文

### Requirement: 正式模式的 canonical 與語言關聯
正式（production）建置的內容頁 SHALL 輸出指向自身的 canonical、`og:url`、互相對應的 `zh-Hant`、`en` 與 `x-default` hreflang，並允許收錄；預覽模式與 404 頁 MUST 標示 `noindex,nofollow` 且不輸出 canonical。

#### Scenario: 預覽建置
- **WHEN** 以 `BUILD_MODE=preview` 建置
- **THEN** 所有頁面都是 `noindex,nofollow`，且沒有 canonical

### Requirement: Sitemap 與 robots
正式建置 SHALL 產生列出所有內容頁的 `sitemap.xml`，並在 `robots.txt` 指向它；預覽建置的 `robots.txt` MUST 禁止所有爬蟲，且不產生 sitemap。

#### Scenario: 正式建置
- **WHEN** 以正式模式建置
- **THEN** `sitemap.xml` 包含所有中英文內容頁網址

### Requirement: 正式網址設定
正式建置 SHALL 需要有效的 HTTPS `SITE_URL`，其路徑 MUST 與 `BASE_PATH` 一致，且不得是 localhost 或範例網域。

#### Scenario: 網址不一致
- **WHEN** `SITE_URL` 的路徑與 `BASE_PATH` 不同
- **THEN** 建置失敗

### Requirement: 社群分享資訊
每個頁面 SHALL 輸出 `og:site_name`（中心正式名稱）、`og:locale`、`og:title` 與 `og:description`；正式模式下活動頁 MUST 使用活動照片作為 `og:image`。

#### Scenario: 分享活動頁
- **WHEN** 正式網站的活動頁被分享到社群平台
- **THEN** 預覽顯示活動題名、摘要與活動照片

### Requirement: 搜尋引擎驗證檔
`content/site-verification.json` 列出的 Google Search Console 驗證檔 SHALL 隨網站發布在根目錄，內容 MUST 與檔名相符；未登錄的驗證檔不得發布。

#### Scenario: 驗證檔遺失
- **WHEN** 已登錄的驗證檔沒有出現在建置產物中
- **THEN** 產物檢查失敗
