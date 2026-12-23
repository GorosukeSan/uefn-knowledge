# fort_vehicle.GetPassengers

> Summary: fort_vehicle.GetPassengers
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}
GetPassengers<public>()<transacts>:[]fort_character = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `GetOccupants` instead. To convert to `fort_character`, use `for (Agent : Vehicle.GetOccupants(), Character := Agent.GetFortCharacter[])\{ Character \}`."}`: deprecated

## Behavior in the editor
- Verified (v44.00, in the editor; the vehicle's list and the player's GetVehicle agree): `The list before boarding → AddAgent[P] → the list and the player's GetVehicle → RemoveAgent[P] → the list and GetVehicle → AddAgent → RemoveAll → back to the original position` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## Notes
- Deprecated: use `GetOccupants`. If you need `fort_character`, convert it with `Agent.GetFortCharacter[]`.

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 乗り物に乗っている`fort_character`を配列で返す。
getpassengers_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Value := Vehicle.GetPassengers()
            Print("GetPassengers を取得した")
```
