# entity.SetGlobalTransform

> Summary: Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
(InEntity:entity).SetGlobalTransform<native><public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts><predicts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.SetGlobalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Place a child of parent (100,2000,0) at Global (150,2000,30)` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)`
- Partially verified (v44.00, in the editor): `Reverse direction: SetLocalTransform (50,0,30) on a child of parent (100,2000,0) and read GetGlobalTransform` → `global=(L=150.000000,U=2000.000000,F=30.000000) local=(L=50.000000,U=0.000000,F=30.000000)` — second direction: placing the child at Global (150,2000,30) gave Local (50,0,30)
- Verified (v44.00, in the editor; 2 ways: writing Global and reading Local, and writing Local and reading Global)

## Specification
- The created `transform_component` is added to the entity's components (UEFN editor record: just doing `SetGlobalTransform` gave 2 `GetComponents`, with a transform).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 位置だけ差し替える（回転・スケールは保つ）
Teleport(E:entity, P:vector3):void =
    var T:transform = E.GetGlobalTransform()
    set T.Translation = P
    E.SetGlobalTransform(T)
```
