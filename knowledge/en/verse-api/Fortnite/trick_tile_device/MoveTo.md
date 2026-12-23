# trick_tile_device.MoveTo

> Summary: Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Only the trigger will move, the target buildings will not change.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
# Only the trigger will move, the target buildings will not change.
MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

# Moves the `trick_tile_device` to the specified `Transform` over the specified time, in seconds.
# Only the trigger will move, the target buildings will not change.
MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

moveto_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        # 移動するのはトリガーだけで、対象の建築物は変わらない。
        Current := Device.GetTransform()
        Result := Device.MoveTo(Current, 3.0)
        case (Result):
            move_to_result.DestinationReached => Print("到着した")
            move_to_result.WillNotReachDestination => Print("到着できない")
```
