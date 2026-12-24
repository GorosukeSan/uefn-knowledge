# fort_vehicle.TeleportTo

> Summary: Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4400}
# Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `IsOnGround / IsInAir / IsInWater while stationary → 0.2 seconds after TeleportTo 10m up → 3 seconds after` → `rest ground=1 air=0 water=0 | teleport=1 dz=982.626826 ground=0 air=1 water=0 | after3s ground=1 air=0 water=0`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Teleports the `fort_vehicle` to the given `Position` and `Rotation`. This can fail (`<decides>`).
teleportto_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.TeleportTo[vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, MakeRotationFromYawPitchRollDegrees(0.0, 0.0, 0.0)]):
                Print("TeleportTo succeeded")
            else:
                Print("TeleportTo failed")
```
