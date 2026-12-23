# creative_device.MoveTo

> Summary: Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

@available {MinUploadedAtFNVersion := 4000}
# Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- Overloads: 3

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; the MoveTo result and the change of GetTransform): `Result of MoveTo(X+100, 0.5 s) and the change in GetTransform → TeleportTo to put it back` → `result=reached dx=100.000000 back=ok dxBack=0.000000`
<!-- CHK:BEGIN -->

## Notes
- Any animation that is playing is stopped

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したトランスフォームへ時間をかけて移動する。移動が終わるまで待つ。
moveto_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Start := Self.GetGlobalTransform()
        Destination := transform{Translation := Start.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 200.0}, Rotation := Start.Rotation, Scale := Start.Scale}
        Result := Self.MoveTo(Destination, 2.0)
        Print("移動が終わった")
```
