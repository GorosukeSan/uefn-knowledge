# Devices.SpawnProp

> Summary: Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The relative scale defined in the `creative_prop_asset` will be applied upon spawn. Returns tuple: 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases. 1: Success or failure results.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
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

- Overloads: 4

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SpawnProp (Verse transform) with DefaultCreativePropAsset → result. Also try NaN in the position and outside the island (1e8cm)` → `default=1/Ok nan=0/InvalidSpawnPoint far=1/Ok`

## Example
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
