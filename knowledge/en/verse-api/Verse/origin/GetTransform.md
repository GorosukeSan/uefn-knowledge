# origin.GetTransform

> Summary: origin.GetTransform
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTransform of an entity_origin held as origin (before and after moving the target)` → `(L=1.000000,U=2.000000,F=3.000000) afterMove=(L=5.000000,U=6.000000,F=7.000000)`

## Specification
- UEFN editor record: for `entity_origin`, `(1, 2, 3)` → `(5, 6, 7)` before and after moving the target. It returns the latest value on every call (no caching).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Where(O:origin)<transacts>:vector3 =
    O.GetTransform().Translation
```
