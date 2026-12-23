# transform_component

> Summary: Stores the transforms for an entity, which are used to position the entity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Stores the transforms for an entity, which are used to position the entity.
transform_component<native><public> := class<final><final_super>(component):
    # Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform
    var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # LocalTransform to its parent/origin
    var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # alternate origin than the default parent entity
    var Origin<public>:?origin = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `GlobalTransform` | `var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform |
| `LocalTransform` | `var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | LocalTransform to its parent/origin |
| `Origin` | `var Origin<public>:?origin = external {}` | alternate origin than the default parent entity |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The transform_component of entity{} and of a child entity with SetLocalTransform` → `fresh=none child=global=(L=0.000000,U=10.000000,F=100.000000) local=(L=0.000000,U=10.000000,F=0.000000)`

## Specification
- `LocalTransform` is the transform relative to the parent (or `Origin`) (digest). UEFN editor record: for a child `SetLocalTransform` from the parent, `global` is `(L=0, U=10, F=100)` and `local` is `(L=0, U=10, F=0)`.
- UEFN editor record: `entity{}` (one not put in the scene) has no `transform_component` (`fresh=none`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Lift(T:transform_component)<transacts>:void =
    set T.LocalTransform.Translation.Up = 100.0
```
