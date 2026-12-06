# bank_vault_interface.Reset

> 要約: 金庫を既定の状態に戻し、デバイスを非アクティブ化して全ウィークポイントを最大体力まで回復する。デバイスが有効である必要がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores vault to default state, deactivates the device, and heals all weakpoints to max health. Requires the device to be enabled.
(/Fortnite.com/Devices/bank_vault_interface:)Reset<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- デバイスの有効化が前提
