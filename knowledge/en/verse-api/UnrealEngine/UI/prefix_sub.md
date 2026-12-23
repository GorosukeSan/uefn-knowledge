# UI.prefix'-'

> Summary: Makes a `vector2` by inverting the signs of `Operand`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `-(3,4) / -(3,-4)i` → `f=(X=-3.000000,Y=-4.000000) i=(X=-3,Y=4)`
- Verified (v44.00, in the editor; matches hand calculation): `Compare the vector2 functions and operators with hand calculation` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## Specification (declarations)
- (3,4) → (-3,-4), (3,-4)i → (-3,4) (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Flip(V:vector2)<computes>:vector2 =
    -V
```
