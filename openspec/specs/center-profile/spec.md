# center-profile Specification

## Purpose

定義中心簡介、組織人員、諮詢委員、設備與平台、教育訓練、產學合作、研究計畫與首頁實績統計的呈現規則，讓中心資訊正確且有依據。

## Requirements

### Requirement: 中心主任資訊
組織人員頁 SHALL 呈現中心主任的姓名、職稱、學歷、背景、研究專長與經歷段落；必要欄位不完整 MUST 使建置失敗。

#### Scenario: 經歷段落空白
- **WHEN** 中心主任的某個經歷段落沒有內容
- **THEN** 內容驗證失敗

### Requirement: 諮詢委員名冊
諮詢委員 SHALL 以單一名冊呈現姓名與單位；當然委員以 `appointment: ex-officio` 標示，備註只列當然委員，不區分召集人職務；任期日期 MUST 為有效日期。

#### Scenario: 當然委員
- **WHEN** 名冊中有三院院長擔任當然委員
- **THEN** 他們與其他委員列在同一份名冊，並附當然委員備註

### Requirement: 研究計畫須明確掛名中心
研究計畫頁 SHALL 只列出明確掛名中心的計畫，每項 MUST 提供中心角色（centerRole）與對應的掛名依據（centerSourceId，且包含在 sourceIds 中）；教授或實驗室主持的其他計畫不自動視為中心計畫。

#### Scenario: 缺少掛名依據
- **WHEN** 一項研究計畫沒有 centerSourceId
- **THEN** 內容驗證失敗並指出缺少中心掛名依據

### Requirement: 研究計畫狀態與期間
研究計畫 SHALL 標示團隊與狀態（ongoing、completed、historical）；執行期間與報告日期分欄維護，日期 MUST 有效且結束日期不早於開始日期。

#### Scenario: 期間錯誤
- **WHEN** 研究計畫的結束日期早於開始日期
- **THEN** 內容驗證失敗

### Requirement: 首頁實績統計
首頁 SHALL 依建置日期統計中心的歷史交流紀錄與中心主辦場次，並列出每組實績的依據；統計 MUST 排除草稿、行程預告、未來及當日尚未結束的活動，依議程（program）的紀錄不計入主辦場次。

#### Scenario: 未來活動
- **WHEN** 一筆活動的結束日期晚於建置日期
- **THEN** 它不計入首頁的實績數字

### Requirement: 聯絡資訊
聯絡我們頁 SHALL 提供中心公開的聯絡信箱；正式發布時 MUST 至少有一個有效的公開聯絡入口。

#### Scenario: 寄信
- **WHEN** 訪客點選聯絡信箱
- **THEN** 開啟 `mailto:` 連結

### Requirement: 研究計畫頁以單一清單呈現
研究計畫頁 SHALL 將所有計畫列在同一份清單，SHALL NOT 依團隊或主持人分段；每項計畫 SHALL 顯示計畫主持人與中心角色，讓訪客不需分段即可辨識。

#### Scenario: 瀏覽研究計畫頁
- **WHEN** 訪客開啟研究計畫頁
- **THEN** 看到一份包含全部計畫的清單，沒有「研究合作計畫」或「某教授主持計畫」等分段標題，每項都標示主持人
