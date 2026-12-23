# Devices.SpawnProp

> 要約: `creative_prop_asset` から `creative_prop` を指定した位置・回転（cm単位）にスポーンする。アセットの相対スケールが適用される。`creative_prop` の可否と `spawn_prop_result` のタプルを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The relative scale defined in the `creative_prop_asset` will be applied upon spawn.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:tuple(?creative_prop, spawn_prop_result)

# Spawns a `creative_prop` at the specified `Transform`. `Units are in cm.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts>:tuple(?creative_prop, spawn_prop_result)

@available {MinUploadedAtFNVersion := 4400}
# Spawns a `creative_prop` at the specified `Transform`. Units are in cm.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Transform:(/Verse.org/SpatialMath:)transform)<transacts>:tuple(?creative_prop, spawn_prop_result)

@available {MinUploadedAtFNVersion := 4400}
# Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The relative scale defined in the `creative_prop_asset` will be applied upon spawn.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts>:tuple(?creative_prop, spawn_prop_result)
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `DefaultCreativePropAsset で SpawnProp（Verse の transform）→ 結果。位置に NaN、島の外（1e8cm）も試す` → `default=1/Ok nan=0/InvalidSpawnPoint far=1/Ok`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 小道具のアセットから creative_prop をスポーンし、少し待って破棄する。
spawnprop_example := class(creative_device):
    @editable
    Asset:creative_prop_asset = DefaultCreativePropAsset

    OnBegin<override>()<suspends>:void =
        SpawnResult := SpawnProp(Asset, GetTransform())
        if (Prop := SpawnResult(0)?):
            Print("スポーンした")
            Sleep(5.0)
            Prop.Dispose()
        else:
            Print("スポーンできなかった")
```
