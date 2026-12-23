# fort_vehicle_seat

> Summary: Represents a seat in a `fort_vehicle`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Vehicles`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Occupant` | `var<private> Occupant<public>:?agent` | The `agent` currently occupying this seat, if any. |
| `Vehicle` | `var<private> Vehicle<public>:fort_vehicle` | The `fort_vehicle` this seat belongs to. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsDriverSeat](IsDriverSeat.md) | Succeeds if this is a driver seat. |
| [SetOccupant](SetOccupant.md) | Attempts to seat `Agent` into this seat. Fails if the seat is occupied or the agent cannot be seated. Setting the occupa |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
