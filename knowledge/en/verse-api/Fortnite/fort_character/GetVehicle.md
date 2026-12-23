# fort_character.GetVehicle

> Summary: Returns the `fort_vehicle` for `InCharacter`. Fails if `InCharacter` is not associated with a `fort_vehicle`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the `fort_vehicle` for `InCharacter`.
# Fails if `InCharacter` is not associated with a `fort_vehicle`.
(InCharacter:fort_character).GetVehicle<native><public>()<transacts><decides>:fort_vehicle
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetVehicle(...)` on a value of `fort_character`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetVehicle[] of a walking player` → `fail`
- Verified (v44.00, in the editor; matches fort_vehicle GetOccupants before and after boarding): `The list before boarding → AddAgent[P] → the list and the player's GetVehicle → RemoveAgent[P] → the list and GetVehicle → AddAgent → RemoveAll → back to the original position` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `InCharacter` の `fort_vehicle` を返す。
getvehicle_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetVehicle[]):
                Print("GetVehicle で値が取れた")
            else:
                Print("GetVehicle が失敗した")
```
