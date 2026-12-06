# UI.DotProduct

> Summary: Returns the dot product of `V1` and `V2`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:int = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(3,4) and (1,-2)` → `f=-5.000000 i=-5`
