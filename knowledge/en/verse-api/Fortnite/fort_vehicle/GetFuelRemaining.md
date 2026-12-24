# fort_vehicle.GetFuelRemaining

> Summary: Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. Otherwise, this value will be -1.0.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Returns the fuel state of the vehicle. If the vehicle uses fuel, this value will be between 0.0 and `GetFuelCapacity`. Otherwise, this value will be -1.0.
GetFuelRemaining<public>()<transacts>:float
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetFuelCapacity, GetFuelRemaining → SetFuelRemaining(half), (-5), (twice the capacity) → read back → restore` → `cap=100.000000 fuel0=100.000000 half=100.000000 neg=100.000000 double=100.000000` — with the spawner's default settings (possibly a setting where fuel does not decrease). SetFuelRemaining did not change the value, and fuel did not decrease.

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the remaining fuel of the vehicle. Between 0.0 and `GetFuelCapacity` if it uses fuel, otherwise -1.0.
getfuelremaining_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Value := Vehicle.GetFuelRemaining()
            Print("GetFuelRemaining value: {Value}")
```
