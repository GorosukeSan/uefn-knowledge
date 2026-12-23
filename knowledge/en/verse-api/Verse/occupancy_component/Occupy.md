# occupancy_component.Occupy

> Summary: Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
Occupy<final><public>(NewOccupant:entity)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Occupy by X → Occupy by Y (second time) → Occupy by its own entity` → `now[en=t can=t occupant=some] occ1=ok after[en=t can=t occupant=some] occ2=fail self=fail`

## Specification
- In the editor: `OccupiedEvent` once with `Occupy`, and the other component is itself.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Sit(Seat:occupancy_component, Who:entity)<transacts>:void =
    # 無効、またはすでに占有されていると失敗する
    if (Seat.Occupy[Who]):
        Print("seated")
    else:
        Print("seat unavailable")
```
