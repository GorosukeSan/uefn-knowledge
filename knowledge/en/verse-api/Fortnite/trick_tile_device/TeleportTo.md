# trick_tile_device.TeleportTo

> Summary: Teleports the `trick_tile_device` to the specified `Position` and `Rotation`. Only the trigger will teleport, the target buildings will not change.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports the `trick_tile_device` to the specified `Position` and `Rotation`.
# Only the trigger will teleport, the target buildings will not change.
TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `trick_tile_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
# Only the trigger will teleport, the target buildings will not change.
TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

teleportto_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        Current := Device.GetTransform()
        Target := vector3{X := Current.Translation.X + 300.0, Y := Current.Translation.Y, Z := Current.Translation.Z}
        if (Device.TeleportTo[Target, Current.Rotation]):
            Print("トリガーを移動した")
```
