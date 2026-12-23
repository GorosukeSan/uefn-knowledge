# advanced_storm_beacon_device.TeleportTo

> Summary: Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`. Existing storms will not target the new location, but newly generated storms will.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`.
# Existing storms will not target the new location, but newly generated storms will.
TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `advanced_storm_beacon_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
# Existing storms will not target the new location, but newly generated storms will.
TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Notes
- Existing storms do not target the new position

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `advanced_storm_beacon_device` を指定した位置・回転へテレポートする。既存の嵐は新しい位置を狙わないが、新しく生成される嵐は狙う。失敗することがある（`<decides>`）。
teleportto_example := class(creative_device):
    @editable
    Target:advanced_storm_beacon_device = advanced_storm_beacon_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.TeleportTo[vector3{X := 0.0, Y := 0.0, Z := 100.0}, MakeRotationFromYawPitchRollDegrees(0.0, 0.0, 0.0)]):
            Print("TeleportTo が成功した")
        else:
            Print("TeleportTo が失敗した")
```
