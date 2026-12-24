# fort_vehicle.IsInWater

> Summary: Succeeds if this `fort_vehicle` is standing in water.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Succeeds if this `fort_vehicle` is standing in water.
IsInWater<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsOnGround / IsInAir / IsInWater while stationary → 0.2 seconds after TeleportTo 10m up → 3 seconds after` → `rest ground=1 air=0 water=0 | teleport=1 dz=982.626826 ground=0 air=1 water=0 | after3s ground=1 air=0 water=0`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Succeeds if the `fort_vehicle` is on or in water (`<decides>`).
isinwater_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.IsInWater[]):
                Print("IsInWater succeeded")
            else:
                Print("IsInWater failed")
```
