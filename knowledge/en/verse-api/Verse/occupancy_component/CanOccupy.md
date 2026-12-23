# occupancy_component.CanOccupy

> Summary: Reports whether this component can be occupied, i.e. not disabled or already occupied.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Reports whether this component can be occupied, i.e. not disabled or already occupied.
CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- v44.00: `When empty / with X on while X is occupied / with Y while X is occupied` → `free=t sameAgain=t other=t`

## Specification
- In the editor: when empty, as X while X occupies it, and as Y while X occupies it, all succeed (`free=t sameAgain=t other=t`). Unlike the digest description, it "succeeds even if occupied".

## Notes
- In the editor of v44.00, it succeeded even while occupied and even after Disable (different from the digest description "fails if disabled or occupied"). Decide whether it can be occupied by whether `Occupy[]` succeeds (v44.00).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

IsFree(Seat:occupancy_component, Who:entity)<reads>:logic =
    if (Seat.CanOccupy[Who]):
        true
    else:
        false
```
