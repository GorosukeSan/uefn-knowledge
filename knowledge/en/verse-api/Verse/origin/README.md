# origin

> Summary: Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
origin<native><public> := interface<epic_internal>:
    GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetTransform](GetTransform.md) |  |

## Specification
- UEFN editor record: `GetTransform()` of `entity_origin` held as `origin` was `(1, 2, 3)` before moving the target and `(5, 6, 7)` after.

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# origin の高さ
Height(O:origin)<transacts>:float =
    O.GetTransform().Translation.Up
```
