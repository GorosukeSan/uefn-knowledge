# entity.ResetOrigin

> Summary: Resets the origin of this entity, which will now default to its parent
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Resets the origin of this entity, which will now default to its parent
(InEntity:entity).ResetOrigin<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.ResetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Origin, Global, and Local after ResetOrigin` → `hasOrigin=false global=(L=300.000000,U=2000.000000,F=10.000000) local=(L=300.000000,U=2000.000000,F=10.000000)`
- Verified (v44.00, in the editor; GetOrigin failing and Global no longer following when the basis is moved): `Use another entity as the base with SetOrigin(entity_origin); compare how Global follows when the base moves, and after GetOrigin, ResetOrigin` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## Specification
- The basis after reset is the parent (digest). Comparing UEFN editor records, an entity that had Local `(0, 0, 10)` with origin `(300, 2000, 0)` kept Global `(300, 2000, 10)` after ResetOrigin while Local was converted to `(300, 2000, 10)`. The position does not move; only the basis changes from the origin to the parent.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin を外して親基準に戻す
Release(F:entity):void =
    F.ResetOrigin()
```
