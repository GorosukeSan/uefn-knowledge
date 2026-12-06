# carryable_spawner_device.SetCarryableMesh

> 要約: キャリアブルのメッシュを設定する。スポーン済みなら即時反映され、以後スポーンするものにも適用される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Set the mesh of the carryable.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMesh<public>(Mesh:mesh):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
