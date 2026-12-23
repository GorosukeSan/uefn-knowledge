# UI.operator'/'

> Summary: Makes a `vector2` by dividing the components of `Left` by `Right`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4)/2 / (3,4)/(2,8) / (3,4)/0` → `byF=(X=1.500000,Y=2.000000) byV=(X=1.500000,Y=0.500000) byZero=(X=Inf,Y=Inf)`
- Verified (v44.00, in the editor; matches hand calculation): `Compare the vector2 functions and operators with hand calculation` → `distance=1 distance2=1 dot=1 add=11 sub=11 mul=11 div=11 neg=11 lerp=11 reflect=11 toString={x=3.000000,y=-4.000000}`

## Specification (declarations)
- Division between vectors is per component: (3,4)/(2,8) → (1.5, 0.5) (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Half(V:vector2)<computes>:vector2 =
    V / 2.0
```
