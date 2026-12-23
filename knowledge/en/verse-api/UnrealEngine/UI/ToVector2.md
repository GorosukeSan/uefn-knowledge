# UI.ToVector2

> Summary: Makes a `vector2` by converting the components of `V` to `float`s.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- v44.00: `ToVector2((3,-4)i)` → `(X=3.000000,Y=-4.000000)`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

ToFloat(V:vector2i)<transacts>:vector2 =
    ToVector2(V)
```
