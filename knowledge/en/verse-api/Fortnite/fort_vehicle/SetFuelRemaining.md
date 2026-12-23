# fort_vehicle.SetFuelRemaining

> Summary: Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Sets remaining amount of fuel. Clamped between 0.0 and max fuel capacity.
SetFuelRemaining<public>(Amount:float)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetFuelCapacity, GetFuelRemaining → SetFuelRemaining(half), (-5), (twice the capacity) → read back → restore` → `cap=100.000000 fuel0=100.000000 half=100.000000 neg=100.000000 double=100.000000` — with the spawner's default settings (possibly a setting where fuel does not decrease). SetFuelRemaining did not change the value, and fuel did not decrease.

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 残り燃料を設定する。0.0から最大燃料容量の範囲に収められる。
setfuelremaining_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Vehicle.SetFuelRemaining(20.0)
```
