# UI.ToString

> Summary: Makes a `string` representation of `V`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:string = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `<computes>`: pure computation

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ToString((3,4)) / ToString((3,-4)i)` → `f={x=3.000000,y=4.000000} i={x=3,y=-4}`
