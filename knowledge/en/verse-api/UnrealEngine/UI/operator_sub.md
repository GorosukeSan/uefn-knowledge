# UI.operator'-'

> Summary: Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4)-(1,-2)` → `f=(X=2.000000,Y=6.000000) i=(X=2,Y=6)`
- Verified (v44.00, in the editor; matches hand calculation): `Compare the vector2 functions and operators with hand calculation` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Delta(A:vector2, B:vector2)<computes>:vector2 =
    A - B
```
