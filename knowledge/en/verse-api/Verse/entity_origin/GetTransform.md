# entity_origin.GetTransform

> Summary: entity_origin.GetTransform
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `entity_origin{Entity := T}.GetTransform()` → `(L=1.000000,U=2.000000,F=3.000000)`

## Specification
- UEFN editor record: `entity_origin{Entity := T}.GetTransform()` is `(L=1.000000, U=2.000000, F=3.000000)` (as the position of `T`).
- Moving `Entity` changes the value of the next call (UEFN editor record: `(1, 2, 3)` before moving, `(5, 6, 7)` after).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

HeightOf(O:entity_origin)<transacts>:float =
    O.GetTransform().Translation.Up
```
