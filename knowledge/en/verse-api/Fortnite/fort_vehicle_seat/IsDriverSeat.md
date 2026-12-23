# fort_vehicle_seat.IsDriverSeat

> Summary: Succeeds if this is a driver seat.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Succeeds if this is a driver seat.
IsDriverSeat<native><public>()<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsDriverSeat and Occupant for each seat of the vehicle's GetSeats → SetOccupant(P) on the second seat → GetVehicle, GetPassengers, GetDrivers → SetOccupant(P) on the driver's seat → SetOccupant(false)` → `seats=2 driverFlags=10 start occ=0 drv=0 pas=0 in=0 | seat2 ok=1 seatOcc=1 occ=1 drv=0 pas=1 in=1 | seat1 ok=0 seatOcc=0 occ=1 drv=0 pas=1 in=1 | clear ok=0 seatOcc=0 occ=1 in=1`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このシートが運転席なら成功する（`<decides>`）。
isdriverseat_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
            Seat := Vehicle.GetSeats()[0]
        then:
            if (Seat.IsDriverSeat[]):
                Print("IsDriverSeat が成功した")
            else:
                Print("IsDriverSeat が失敗した")
```
