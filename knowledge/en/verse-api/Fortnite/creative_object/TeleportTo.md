# creative_object.TeleportTo

> Summary: Teleports the `creative_object` to the specified `Position` and `Rotation`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Teleports the `creative_object` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `creative_object` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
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
- v44.00: on a derived creative_device (the test device itself), `TeleportTo[Y+50] → GetTransform → TeleportTo to put it back` → `ok=ok dy=50.000000 back=ok dyBack=0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Teleports to the given transform. This can fail.
teleportto_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Destination := Prop.GetTransform()
        if (Prop.TeleportTo[Destination]):
            Print("Teleported")
        else:
            Print("Could not teleport")
```
