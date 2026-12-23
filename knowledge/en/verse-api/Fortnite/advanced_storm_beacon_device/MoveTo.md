# advanced_storm_beacon_device.MoveTo

> Summary: Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Existing storms will not target the new location, but newly generated storms will.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves the `advanced_storm_beacon_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `advanced_storm_beacon_device` to the specified `Transform` over the specified time, in seconds.
# Existing storms will not target the new location, but newly generated storms will.
MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Existing storms do not target the new position

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /UnrealEngine.com/Temporary/SpatialMath }

# ビーコンを今の位置から 3 秒かけて指定の位置へ動かす。
moveto_example := class(creative_device):
    @editable
    Beacon:advanced_storm_beacon_device = advanced_storm_beacon_device{}

    OnBegin<override>()<suspends>:void =
        Start := Beacon.GetTransform()
        Result := Beacon.MoveTo(Start.Translation + vector3{X := 0.0, Y := 0.0, Z := 300.0}, Start.Rotation, 3.0)
        Print("移動が終わった")
```
