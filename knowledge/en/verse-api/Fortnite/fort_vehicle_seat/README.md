# fort_vehicle_seat

> Summary: One seat in a vehicle. You can see who is sitting there and choose the seat an agent takes.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Vehicles`

## How to use it
You get them from `GetSeats()` on [fort_vehicle](../fort_vehicle/README.md). This seats an agent in a free seat other than the driver's.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Vehicles }
using { /Verse.org/Simulation }

# Fails when no passenger seat is free
SeatAsPassenger(Vehicle:fort_vehicle, Agent:agent)<transacts><decides>:void =
    FreeSeats := for:
        Seat : Vehicle.GetSeats()
        not Seat.IsDriverSeat[]
        not Seat.Occupant?
    do:
        Seat
    FreeSeats[0].SetOccupant[option{Agent}]
```

`AddAgent[]` does not let you choose the seat. Use this for someone who should ride along but not drive.

## Behavior and notes
- `SetOccupant[]` could not move someone straight from another seat of the same vehicle (v44.00). Remove them first with `SetOccupant[false]` or `RemoveAgent[]`.
- `SetOccupant[false]` removes the person in the seat. On an empty seat it failed (v44.00).

## Declaration
```verse
# Represents a seat in a `fort_vehicle`.
fort_vehicle_seat<native><public> := class<unique><epic_internal>:
    # Succeeds if this is a driver seat.
    IsDriverSeat<native><public>()<decides><reads>:void

    # The `agent` currently occupying this seat, if any.
    var<private> Occupant<public>:?agent

    # Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupant to `false` will remove any seated agent.
    SetOccupant<native><public>(Value:?agent)<transacts><decides>:void

    # The `fort_vehicle` this seat belongs to.
    var<private> Vehicle<public>:fort_vehicle
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Occupant` | `?agent` | Who is sitting here. `false` when the seat is free |
| `Vehicle` | `fort_vehicle` | The vehicle this seat belongs to |

## Functions
| Function | Description |
| --- | --- |
| `IsDriverSeat` | Succeeds for the driver's seat |
| `SetOccupant` | Seats an agent, or removes them with `false`. Fails if, for example, someone is already there |

## Related
- [fort_vehicle](../fort_vehicle/README.md)
