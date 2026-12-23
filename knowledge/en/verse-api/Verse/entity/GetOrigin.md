# entity.GetOrigin

> Summary: Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail
(InEntity:entity).GetOrigin<native><public>()<transacts><decides>:origin
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetOrigin[] of an entity with no SetOrigin` → `fail`
- Verified (v44.00, in the editor; reading of GetOrigin and Global following when the basis is moved): `Use another entity as the base with SetOrigin(entity_origin); compare how Global follows when the base moves, and after GetOrigin, ResetOrigin` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## Specification
- It fails after `ResetOrigin` (`hasOrigin=false` in the UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin が entity なら、その entity を返す
OriginEntity(E:entity)<transacts><decides>:entity =
    entity[E.GetOrigin[]]
```
