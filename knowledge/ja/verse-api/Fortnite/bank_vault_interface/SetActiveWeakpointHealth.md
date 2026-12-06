# bank_vault_interface.SetActiveWeakpointHealth

> 要約: アクティブなウィークポイントの体力を設定する。`0.0` または false で破壊され、`WeakpointMaxHealth` が上限になる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Set active weakpoint's health. Setting it to `0.0` or false will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
SetActiveWeakpointHealth<public>(newHealth:float):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
