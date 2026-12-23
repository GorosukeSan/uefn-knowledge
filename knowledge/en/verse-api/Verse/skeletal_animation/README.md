# skeletal_animation

> Summary: A modifier of skeletons, used to animate meshes using skeletal animation
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# A modifier of skeletons, used to animate meshes using skeletal animation
skeletal_animation<native><public> := class<castable><epic_internal>(modifier(skeleton)):
    Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## Notes
- Experimental (`@experimental`) feature. Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }

# 再生してイーズアウトの用意をする
Start(E:entity, A:skeletal_animation):void =
    if (R := E.PlaySkeletalAnimation[A]):
        R.Easeable.EaseOut()
```
