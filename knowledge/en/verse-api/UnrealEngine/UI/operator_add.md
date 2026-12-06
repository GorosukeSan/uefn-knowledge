# UI.operator'+'

> Summary: Makes a `vector2` by component-wise addition of `Left` and `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4)+(1,-2) (float / int)` → `f=(X=4.000000,Y=2.000000) i=(X=4,Y=2)`
