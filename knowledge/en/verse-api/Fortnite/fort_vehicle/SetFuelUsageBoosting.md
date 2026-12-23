# fort_vehicle.SetFuelUsageBoosting

> Summary: Sets amount of fuel used per second while boosting.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Sets amount of fuel used per second while boosting.
SetFuelUsageBoosting<public>(Value:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetFuelUsageIdle(10) → fuel used in 1 s with nobody aboard / with the player aboard → restore` → `empty1s=0.000000 occupied1s=0.000000` — with the spawner's default settings (possibly a setting where fuel does not decrease). SetFuelRemaining did not change the value, and fuel did not decrease.

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ブースト中に1秒あたり消費する燃料の量を設定する。
setfuelusageboosting_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Vehicle.SetFuelUsageBoosting(1.0)
```
