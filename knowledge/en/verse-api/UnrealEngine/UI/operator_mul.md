# UI.operator'*'

> Summary: Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- Overloads: 4

## Properties (from the declaration)
- `<computes>`: pure computation
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4)*2 / 0.5*(3,4) / (3,4)i*3` → `vf=(X=6.000000,Y=8.000000) fv=(X=1.500000,Y=2.000000) vi=(X=9,Y=12)`
