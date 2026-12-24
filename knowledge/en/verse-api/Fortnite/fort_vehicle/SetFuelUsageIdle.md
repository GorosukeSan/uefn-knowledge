# fort_vehicle.SetFuelUsageIdle

> Summary: Sets amount of fuel used per second while idle.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Sets amount of fuel used per second while idle.
SetFuelUsageIdle<public>(Value:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `SetFuelUsageIdle(10) → fuel used in 1 s with nobody aboard / with the player aboard → restore` → `empty1s=0.000000 occupied1s=0.000000` — with the spawner's default settings (possibly a setting where fuel does not decrease). SetFuelRemaining did not change the value, and fuel did not decrease.

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Sets the amount of fuel consumed per second while idle.
setfuelusageidle_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Vehicle.SetFuelUsageIdle(1.0)
```
