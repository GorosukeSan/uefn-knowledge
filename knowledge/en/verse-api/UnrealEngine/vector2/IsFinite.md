# vector2.IsFinite

> Summary: Returns `V` if all components are finite. Fails if any of the components are not finite.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/UI:)vector2).(/UnrealEngine.com/Temporary/UI:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsFinite(...)` on a value of `vector2`
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsFinite[] of (1,2) and (Inf,0)` → `finite=ok inf=fail`

## Notes
- The return value is the same as the input. Because it has the form `if (F := V.IsFinite[])`, the verified value can be used as is.
- `MakeUnitVector` calls this first, so a non-finite vector fails at normalization.
- `/Verse.org/SpatialMath` version: as of v43.12, `/Verse.org` has no vector2.

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExFin_vector2(V:vector2)<computes><decides>:vector2 =
    V.IsFinite[]
```
