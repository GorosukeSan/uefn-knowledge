# occupancy_component.CanOccupy

> Summary: Reports whether this component can be occupied, i.e. not disabled or already occupied.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Reports whether this component can be occupied, i.e. not disabled or already occupied.
CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `When empty / with X on while X is occupied / with Y while X is occupied` → `free=t sameAgain=t other=t`

## Notes
- In the editor of v44.00, it succeeded even while occupied and even after Disable (different from the digest description "fails if disabled or occupied"). Decide whether it can be occupied by whether `Occupy[]` succeeds (partially verified (v44.00, in the editor)).
