# fort_vehicle.GetOccupants

> Summary: Returns an array with all `agent` currently occupying the vehicle.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Returns an array with all `agent` currently occupying the vehicle.
GetOccupants<public>()<reads>:[]agent
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Verified (v44.00, in the editor; the vehicle's list and the player's GetVehicle agree): `The list before boarding → AddAgent[P] → the list and the player's GetVehicle → RemoveAgent[P] → the list and GetVehicle → AddAgent → RemoveAll → back to the original position` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 乗り物に乗っているすべての`agent`を配列で返す。
getoccupants_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Agents := Vehicle.GetOccupants()
            Print("GetOccupants: {Agents.Length} 人")
```
