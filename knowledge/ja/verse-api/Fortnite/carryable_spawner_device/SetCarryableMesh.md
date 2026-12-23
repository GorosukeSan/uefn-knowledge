# carryable_spawner_device.SetCarryableMesh

> 要約: キャリアブルのメッシュを設定する。スポーン済みなら即時反映され、以後スポーンするものにも適用される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the mesh of the carryable.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMesh<public>(Mesh:mesh):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Assets }

# 運べるオブジェクトのメッシュを差し替える。
setcarryablemesh_example := class(creative_device):
    @editable
    Spawner:carryable_spawner_device = carryable_spawner_device{}
    @editable
    NewMesh:?mesh = false

    OnBegin<override>()<suspends>:void =
        if (Mesh := NewMesh?):
            Spawner.SetCarryableMesh(Mesh)
```
