# carryable_spawner_device.SetCarryableMaterial

> 要約: キャリアブルのマテリアルを設定する。`Index` で適用するマテリアルスロットを指定する。スポーン済みなら即時反映され、以後スポーンするものにも適用される。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the material of the carryable.
# Index describes which material index on the mesh the material will apply to.
# This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
SetCarryableMaterial<public>(Material:material, ?Index:int = external {}):void = external {}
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

# 運べるオブジェクトのマテリアルを差し替える。
setcarryablematerial_example := class(creative_device):
    @editable
    Spawner:carryable_spawner_device = carryable_spawner_device{}
    @editable
    NewMaterial:?material = false

    OnBegin<override>()<suspends>:void =
        if (Material := NewMaterial?):
            Spawner.SetCarryableMaterial(Material)
```
