# UI.Lerp

> Summary: Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite. Returns `From*(1 - Parameter) + To*Parameter`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/UI:)Lerp<public>(From:(/UnrealEngine.com/Temporary/UI:)vector2, To:(/UnrealEngine.com/Temporary/UI:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Origin→(3,4) by 0.5 / 2 / -1` → `half=(X=1.500000,Y=2.000000) two=(X=6.000000,Y=8.000000) neg=(X=-3.000000,Y=-4.000000)`
