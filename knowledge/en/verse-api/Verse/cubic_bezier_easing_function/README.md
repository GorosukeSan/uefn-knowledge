# cubic_bezier_easing_function

> Summary: Cubic bezier easing function. See CubicBezierEasingFunctions for some basic easing values.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
@ignore_constructor_access_specifier
# Cubic bezier easing function. See CubicBezierEasingFunctions for some basic easing values.
cubic_bezier_easing_function<native><public> := class<concrete><computes><epic_internal>(easing_function):
    X0<native><public>:float = external {}

    Y0<native><public>:float = external {}

    X1<native><public>:float = external {}

    Y1<native><public>:float = external {}

    Evaluate<native><override>(Input:float):float
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X0` | `X0<native><public>:float = external {}` |  |
| `Y0` | `Y0<native><public>:float = external {}` |  |
| `X1` | `X1<native><public>:float = external {}` |  |
| `Y1` | `Y1<native><public>:float = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

# Read the control points and check whether it is derived
Describe(E:cubic_bezier_easing_function):float =
    if (ease_in_cubic_bezier_easing_function[E]):
        E.X0
    else:
        E.X1
```
