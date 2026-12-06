# vector3.IsFinite

> Summary: Returns `V` if all components are finite. Fails if any of the components are not finite.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/SpatialMath`

## Declaration
```verse
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Extension function: call `X.IsFinite(...)` on a value of `vector3`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsFinite[] of (1,2,3) and (0,-Inf,0)` → `finite=ok inf=fail`

## Notes
- The return value is the same as the input. Because it has the form `if (F := V.IsFinite[])`, the verified value can be used as is.
- `MakeUnitVector` calls this first, so a non-finite vector fails at normalization.
- `/Verse.org/SpatialMath` version: [../../Verse/vector3/IsFinite.md](../../Verse/vector3/IsFinite.md).

## Example
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExFin_vector3(V:vector3)<computes><decides>:vector3 =
    V.IsFinite[]
```
