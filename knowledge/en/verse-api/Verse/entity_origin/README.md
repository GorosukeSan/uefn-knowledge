# entity_origin

> Summary: class to provide alternative origin to the 'transform_component' as an entity
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# class to provide alternative origin to the 'transform_component' as an entity
entity_origin<native><public> := class<final>(origin):
    @editable
    Entity<native><public>:entity

    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entity` `@editable` | `Entity<native><public>:entity` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) |  |

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Follow(A:entity, B:entity)<transacts>:void =
    A.SetOrigin(entity_origin{Entity := B})
```
