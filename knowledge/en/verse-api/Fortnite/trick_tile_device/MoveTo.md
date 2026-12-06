# trick_tile_device.MoveTo

> Summary: Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Only the trigger will move, the target buildings will not change.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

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
