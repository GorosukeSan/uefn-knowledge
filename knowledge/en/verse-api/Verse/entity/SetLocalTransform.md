# entity.SetLocalTransform

> Summary: Sets the local transform of this entity, in the case the entity does not have a transform_component it will create one and set its local transform
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the local transform of this entity, in the case the entity does not have a transform_component it will create one and set its local transform
(InEntity:entity).SetLocalTransform<native><public>(NewLocalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SetLocalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set the child's Local to (0,0,50), then move the parent to (10,2000,0)` → `global=(L=10.000000,U=2000.000000,F=50.000000)`
- Partially verified (v44.00, in the editor): `Place a child with SetGlobalTransform and then move the parent, and see whether the child's Local stays the same and Global follows` → `local=(L=50.000000,U=0.000000,F=30.000000) global=(L=60.000000,U=2000.000000,F=30.000000)` — Other direction: after Local (0,0,50), moving the parent made Global follow
- Verified (v44.00, in the editor; 2 ways: Global after writing Local and moving the parent, and Local after placing by Global and moving the parent)

## Specification
- The basis of Local is the origin if one was set with `SetOrigin`, otherwise the parent (digest). When the basis moves, Global follows and Local does not change (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 親から見て上に 100cm
Lift(E:entity):void =
    E.SetLocalTransform(transform{Translation := vector3{Forward := 0.0, Left := 0.0, Up := 100.0}})
```
