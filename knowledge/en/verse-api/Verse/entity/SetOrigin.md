# entity.SetOrigin

> Summary: Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
(InEntity:entity).SetOrigin<native><public>(NewOrigin:origin)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SetOrigin(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set origin to T (300,2000,0) and Local (0,0,10)` → `global=(L=300.000000,U=2000.000000,F=10.000000) hasOrigin=true`
- Partially verified (v44.00, in the editor): `Move the origin's T later (does it follow)` → `global=(L=50.000000,U=2000.000000,F=10.000000)`
- Verified (v44.00, in the editor; reading of GetOrigin and Global following when the basis is moved): `Use another entity as the base with SetOrigin(entity_origin); compare how Global follows when the base moves, and after GetOrigin, ResetOrigin` → `origin=1 global=(L=100.000000,U=1000.000000,F=50.000000) afterMove=(L=300.000000,U=1000.000000,F=50.000000) local=(L=0.000000,U=0.000000,F=50.000000) reset origin=0 global=(L=300.000000,U=1000.000000,F=50.000000) afterMove2=(L=300.000000,U=1000.000000,F=50.000000)`

## Specification
- After setting, it follows when the origin is moved (UEFN editor record). `GetTransform()` on the origin side (Global for an entity) becomes the basis.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# F を E の位置基準で動かす
Attach(F:entity, E:entity):void =
    F.SetOrigin(E)
    F.SetLocalTransform(transform{Translation := vector3{Forward := 0.0, Left := 0.0, Up := 50.0}})
```
