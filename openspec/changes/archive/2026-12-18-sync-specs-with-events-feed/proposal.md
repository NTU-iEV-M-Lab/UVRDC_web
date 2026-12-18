# Proposal

## Why

#3（輸出活動清單 events.json）在另一個工作階段以 OpenSpec 規劃，但它的 change 紀錄與 events-feed 規格只存在專案共用資料夾，沒有進 repo；基準規格中「產物檢查」允許的檔案也沒有包含 `events.json`。本 change 把兩者整併進 repo，以 repo 為唯一的規格來源。網站本身不變。

## What Changes

- 將共用資料夾已 archive 的 `add-events-feed` change 紀錄與 events-feed 規格納入 repo，並補上 Purpose。
- build-and-deployment 的「產物檢查」允許的檔案加入 `events.json`。
- `openspec/config.yaml` 加註規格只維護在 repo。

不在本次範圍：網站任何修改；尚未合併的 #4（重新設計中心網站版面）的 change。

## Capabilities

### New Capabilities
（無；events-feed 隨歷史紀錄一併納入）

### Modified Capabilities
- `build-and-deployment`: 產物檢查允許 `events.json`。

## Impact

- 修改：`openspec/specs/`、`openspec/changes/archive/`、`openspec/config.yaml`。
- 網站輸出與 GitHub Actions 不受影響。
