# bank_vault_interface.RestoreActiveWeakpoint

> 要約: アクティブなウィークポイントを全回復する。デバイスが有効で、アクティブなウィークポイントが必要。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
RestoreActiveWeakpoint<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- デバイスの有効化とアクティブなウィークポイントが前提
