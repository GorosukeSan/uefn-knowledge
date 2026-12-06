# bank_vault_interface.StartSequence

> 要約: サーマイトなしで金庫の扉を開けるシーケンスを開始する。一時停止中なら再開する。デバイスが有効である必要がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
StartSequence<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- デバイスの有効化が前提
