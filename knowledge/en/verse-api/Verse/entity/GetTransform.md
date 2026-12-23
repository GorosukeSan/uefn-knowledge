# entity.GetTransform

> Summary: Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `An entity placed at (L=100,U=2000,F=300) and a local child at (F=50)` → `get=(L=100.000000,U=2000.000000,F=300.000000) global=(L=100.000000,U=2000.000000,F=300.000000) child=(L=100.000000,U=2000.000000,F=350.000000)`
- Partially verified (v44.00, in the editor): `An entity with Yaw 90° and Scale 2 / an entity not in the scene` → `rotDeg=90.000000 scaleF=2.000000 notInScene=(L=0.000000,U=0.000000,F=0.000000)`
- Partially verified (v44.00, in the editor): `Parent with rotation and scale > child: compare the child's Global with the composition Local * parent's Global and a hand calculation (scale → rotation → translation). GetTransform before and after SetOrigin` → `byHand=1 byMul=1 rot=1 scale=2.000000 getTransform vs local=0[{Forward = 0.000000, Left = 114.000000, Up = 1012.000000}/{Forward = 7.000000, Left = 5.000000, Up = 6.000000}] hasOrigin=0`

## Specification
- An entity not in the scene has the identity transform (UEFN editor record: `notInScene=(0,0,0)`). Since the implementation is the same as GetGlobalTransform, it is treated as having no parent or origin.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# GetGlobalTransform と同じ値
Where(E:entity):vector3 =
    E.GetTransform().Translation

# entity 自身を origin にして、F が E に追従する
Follow(F:entity, E:entity):void =
    F.SetOrigin(E)
```
