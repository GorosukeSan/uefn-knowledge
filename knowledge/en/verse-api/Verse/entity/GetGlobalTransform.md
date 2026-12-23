# entity.GetGlobalTransform

> Summary: Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns the global transform of this entity, in the case the entity does not have a transform_component it will return the transform of the first parent that has a transform. From <predicts> code on a client, a transform that follows an origin other than an entity, itself or through an ancestor, refuses the read: a resimulation never rewinds what such an origin follows.
(InEntity:entity).GetGlobalTransform<native><public>()<transacts><predicts>:(/Verse.org/SpatialMath:)transform
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetGlobalTransform(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetGlobalTransform().Translation of entity{}` → `(L=0.000000,U=0.000000,F=0.000000)`
- Verified (v44.00, in the editor; agrees with both a hand calculation of scale → rotation → translation and the composition Local * parent's Global): `Parent with rotation and scale > child: compare the child's Global with the composition Local * parent's Global and a hand calculation (scale → rotation → translation). GetTransform before and after SetOrigin` → `byHand=1 byMul=1 rot=1 scale=2.000000 getTransform vs local=0[{Forward = 0.000000, Left = 114.000000, Up = 1012.000000}/{Forward = 7.000000, Left = 5.000000, Up = 6.000000}] hasOrigin=0`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 世界座標の高さ（Up）を読む
HeightOf(E:entity):float =
    E.GetGlobalTransform().Translation.Up

# 位置だけ差し替える（回転・スケールは保つ）
MoveTo(E:entity, P:vector3):void =
    var T:transform = E.GetGlobalTransform()
    set T.Translation = P
    E.SetGlobalTransform(T)
```
