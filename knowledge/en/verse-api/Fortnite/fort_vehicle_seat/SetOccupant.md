# fort_vehicle_seat.SetOccupant

> Summary: Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Vehicles`

## Declaration
```verse
# Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
SetOccupant<native><public>(Value:?agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsDriverSeat and Occupant for each seat of the vehicle's GetSeats → SetOccupant(P) on the second seat → GetVehicle, GetPassengers, GetDrivers → SetOccupant(P) on the driver's seat → SetOccupant(false)` → `seats=2 driverFlags=10 start occ=0 drv=0 pas=0 in=0 | seat2 ok=1 seatOcc=1 occ=1 drv=0 pas=1 in=1 | seat1 ok=0 seatOcc=0 occ=1 drv=0 pas=1 in=1 | clear ok=0 seatOcc=0 occ=1 in=1`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent`をこのシートに座らせようとする。座席が埋まっている、または座れない場合は失敗する（`<decides>`）。`false`を渡すと座っている`agent`を降ろす。
setoccupant_example := class(creative_device):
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
            if (Seat.SetOccupant[false]):
                Print("SetOccupant が成功した")
            else:
                Print("SetOccupant が失敗した")
```
