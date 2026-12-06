# UI.operator'/'

> Summary: Makes a `vector2` by dividing the components of `Left` by `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4)/2 / (3,4)/(2,8) / (3,4)/0` → `byF=(X=1.500000,Y=2.000000) byV=(X=1.500000,Y=0.500000) byZero=(X=Inf,Y=Inf)`
