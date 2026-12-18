# localization Specification

## Purpose

定義中心網站英文版的翻譯完整性與中英文結構一致的要求，確保英文頁面沒有漏譯，且與中文頁面共用相同的識別、日期、照片與來源。

## Requirements

### Requirement: 翻譯完整
每筆公開活動、中心介紹、成員、諮詢委員、研究計畫與素材 SHALL 有英文翻譯；缺少翻譯 MUST 使建置失敗。

#### Scenario: 新活動缺譯
- **WHEN** 新增一筆活動但沒有在 `content/en/` 加入英文翻譯
- **THEN** 建置失敗並指出缺少的翻譯

### Requirement: 英文不得殘留中文
英文內容 SHALL 不包含漢字或空白字串。

#### Scenario: 留有中文
- **WHEN** 英文翻譯的某個段落仍是中文
- **THEN** 建置失敗並指出未翻譯的欄位

### Requirement: 中英結構一致
英文內容的段落、議程、主題、資源、課程重點與經歷段落數量 SHALL 與中文相同；中英文 MUST 共用 slug、日期、照片與來源識別，數字開頭的議程時間保持一致。

#### Scenario: 議程數量不同
- **WHEN** 英文翻譯少了一個議程項目
- **THEN** 建置失敗並指出結構不一致

### Requirement: 介面字串
介面文字（導覽、按鈕、分類、標籤）SHALL 透過 `content/en/messages.json` 翻譯，英文頁面 MUST 不顯示中文介面字串。

#### Scenario: 英文選單
- **WHEN** 訪客在手機上開啟英文頁面的選單
- **THEN** 所有選單項目都是英文
