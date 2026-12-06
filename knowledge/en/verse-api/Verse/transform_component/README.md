# transform_component

> Summary: Stores the transforms for an entity, which are used to position the entity.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Stores the transforms for an entity, which are used to position the entity.
transform_component<native><public> := class<final><final_super>(component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `GlobalTransform` | `var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform |
| `LocalTransform` | `var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}` | LocalTransform to its parent/origin |
| `Origin` | `var Origin<public>:?origin = external {}` | alternate origin than the default parent entity |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `The transform_component of entity{} and of a child entity with SetLocalTransform` → `fresh=none child=global=(L=0.000000,U=10.000000,F=100.000000) local=(L=0.000000,U=10.000000,F=0.000000)`
