# creative_device.TeleportTo

> Summary: Teleports the `creative_device` to the specified `Position` and `Rotation`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports the `creative_device` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4000}
# Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- Overloads: 3

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Verified (v44.00, in the editor; success of TeleportTo and change of GetTransform): `TeleportTo[Y+50] → GetTransform → TeleportTo to put it back` → `ok=ok dy=50.000000 back=ok dyBack=0.000000`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したトランスフォームへテレポートする。失敗することがある。
teleportto_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Destination := Self.GetTransform()
        if (Self.TeleportTo[Destination]):
            Print("テレポートした")
        else:
            Print("テレポートできなかった")
```
