# fort_vehicle.GetSeats

> Summary: Returns an array of all `fort_vehicle_seat`s in the `fort_vehicle`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Returns an array of all `fort_vehicle_seat`s in the `fort_vehicle`.
GetSeats<public>()<reads>:[]fort_vehicle_seat
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `The list before boarding → AddAgent[P] → the list and the player's GetVehicle → RemoveAgent[P] → the list and GetVehicle → AddAgent → RemoveAll → back to the original position` → `before occ=0 drivers=0 passengers=0 seats=2 | add=1 occ=1 drivers=1 passengers=1 seats=2 charVehicle=same addAgain=0 | remove=1 occ=0 drivers=0 passengers=0 seats=2 charVehicle=none removeAgain=0 | removeAll occ=0 drivers=0 passengers=0 seats=2`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns all `fort_vehicle_seat`s of the `fort_vehicle` as an array.
getseats_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            Value := Vehicle.GetSeats()
            Print("Got GetSeats")
```
