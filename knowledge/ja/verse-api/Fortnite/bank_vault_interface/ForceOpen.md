# bank_vault_interface.ForceOpen

> 要約: 残りのウィークポイントを破壊して金庫の扉を開ける。デバイスが有効である必要がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the remaining weakpoints and opens the vault door. Requires the device to be enabled.
ForceOpen<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- デバイスの有効化が前提
