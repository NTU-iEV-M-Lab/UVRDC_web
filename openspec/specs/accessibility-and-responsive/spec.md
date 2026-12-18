# accessibility-and-responsive Specification

## Purpose

定義中心網站的無障礙、字級、響應式版面、降低動畫與無 JavaScript 閱讀要求，讓不同裝置與輔助科技的使用者都能完整使用網站。

## Requirements

### Requirement: WCAG AA
所有公開頁面 SHALL 通過 WCAG AA 自動檢查（axe），沒有違規項目。

#### Scenario: 自動檢查
- **WHEN** 瀏覽器測試以 axe 檢查所有中英文頁面
- **THEN** 沒有 WCAG A／AA 違規

### Requirement: 最小字級
頁面上可見的文字 SHALL 不小於 14px，且在瀏覽器放大字級後主要正文 MUST 仍可閱讀。

#### Scenario: 手機寬度
- **WHEN** 以 360px 寬度開啟任一頁面
- **THEN** 所有可見文字都至少 14px

### Requirement: 響應式版面
所有頁面 SHALL 在 360、768、1280、1440px 寬度下沒有水平溢出，圖片 MUST 正常載入與顯示。

#### Scenario: 平板寬度
- **WHEN** 以 768px 寬度開啟任一頁面
- **THEN** 頁面沒有水平捲動，圖片完整顯示

### Requirement: 鍵盤操作
導覽選單、子選單、篩選按鈕與議程展開 SHALL 可以只用鍵盤操作，且焦點狀態清楚可見。

#### Scenario: 鍵盤開啟子選單
- **WHEN** 訪客在桌機以鍵盤操作「關於中心」子選單
- **THEN** 可以開啟子選單並進入三個子頁

### Requirement: 降低動畫
當訪客設定降低動態效果時，時間軸與進場動畫 SHALL 停用，內容與卡片 MUST 仍可正常顯示與操作。

#### Scenario: 降低動態效果
- **WHEN** 訪客開啟 `prefers-reduced-motion: reduce`
- **THEN** 頁面內容直接顯示，沒有進場動畫

### Requirement: 無 JavaScript 可閱讀
停用 JavaScript 時，活動正文、議程、完整照片、名冊與英文專文 SHALL 仍可閱讀，議程 MUST 可展開。

#### Scenario: 停用 JavaScript
- **WHEN** 訪客停用 JavaScript 開啟活動詳細頁
- **THEN** 可以閱讀正文、展開議程並查看完整照片
