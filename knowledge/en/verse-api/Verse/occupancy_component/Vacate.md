# occupancy_component.Vacate

> Summary: Clear the occupant. No-op when unoccupied.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Clear the occupant. No-op when unoccupied.
Vacate<final><public>()<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Occupy by X → Vacate → Occupy by Y, and Vacate twice while empty` → `vacated[en=t can=t occupant=none] reocc=ok empty_vacate=done`

## Specification
- In the editor: `Occupy` → `Vacate` with X gives `occupant=none`, and `Occupy` with another entity succeeds. Calling `Vacate` twice while empty causes no error.
- In the editor: `VacatedEvent` once with `Vacate`, and the other component is itself.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Leave(Seat:occupancy_component)<transacts>:void =
    # 占有されていなければ何もしない
    Seat.Vacate()
```
