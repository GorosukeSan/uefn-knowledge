# easing_function

> Summary: Base class for an animation easing function.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Base class for an animation easing function.
easing_function<native><public> := class<abstract><computes><epic_internal>:
    Evaluate<native><public>(Input:float):float
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate 3 kinds of easing_function at 0 and 1` → `ends(0/1)=0.000000/1.000000 0.000000/1.000000 0.000000/1.000000 `

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

AllCurves():[]easing_function =
    array{
        linear_easing_function{},
        ease_cubic_bezier_easing_function{},
        ease_in_cubic_bezier_easing_function{},
        ease_out_cubic_bezier_easing_function{},
        ease_in_out_cubic_bezier_easing_function{}}
```
