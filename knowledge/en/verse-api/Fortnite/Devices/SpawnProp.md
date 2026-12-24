# Devices.SpawnProp

> Summary: Spawns one prop from an asset. Returns the prop together with the result.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for things whose number or place is decided during play, such as coins that pop out or platforms players build. If the place is fixed, it is simpler to put a [creative_prop](../creative_prop/README.md) in the level and switch it with `Show` and `Hide`.

## How to use it
Each press of the button spawns a platform in this example. Beyond three, the oldest one is removed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

platform_builder_device := class(creative_device):

    @editable
    BuildButton:button_device = button_device{}

    @editable
    PlatformAsset:creative_prop_asset = DefaultCreativePropAsset

    @editable
    MaxPlatforms:int = 3

    var Platforms:[]creative_prop = array{}

    var BuiltCount:int = 0

    OnBegin<override>()<suspends>:void =
        loop:
            BuildButton.InteractedWithEvent.Await()
            BuildNext()

    BuildNext():void =
        # Each step is 2 meters ahead and 1 meter higher
        Step := BuiltCount * 1.0
        Base := GetGlobalTransform()
        Position := Base.Translation + vector3{Forward := 200.0 * Step, Left := 0.0, Up := 100.0 * Step}
        SpawnResult := SpawnProp(PlatformAsset, Position, Base.Rotation)
        if (Platform := SpawnResult(0)?):
            set BuiltCount += 1
            set Platforms += array{Platform}
            RemoveOldest()

    RemoveOldest():void =
        if:
            Platforms.Length > MaxPlatforms
            Oldest := Platforms[0]
            Rest := Platforms.RemoveElement[0]
        then:
            Oldest.Dispose()
            set Platforms = Rest
```

It returns a tuple. `SpawnResult(0)` is the prop and `SpawnResult(1)` is a [spawn_prop_result](../spawn_prop_result/README.md). The prop is a `?creative_prop`, so check it with `?` in case nothing was spawned.

The code stores the result first instead of calling `SpawnProp` in the `if` condition, so that you can look into the reason when it fails.

Old platforms are removed because there is a limit. Beyond 100 props per device or 200 on the island, you get `TooManyProps`. Remove what you no longer need with `Dispose`.

## Behavior and notes
- With a position and rotation, the prop has the size set in the asset. With a `transform`, that size went back to 1 (v43.10). For assets with their own scale, pass the position and rotation.
- With NaN in the position, nothing was spawned and `InvalidSpawnPoint` came back (v44.00).
- A position far outside the island still returned `Ok` (v44.00). `Ok` does not mean that the prop is somewhere visible.
- The versions that take `/Verse.org/SpatialMath` types need a project uploaded on v44.00 or later.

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
