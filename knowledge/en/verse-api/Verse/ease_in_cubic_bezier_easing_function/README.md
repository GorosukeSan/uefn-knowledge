# ease_in_cubic_bezier_easing_function

> Summary: `EaseIn` animations start slow, then speed up towards the end.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# `EaseIn` animations start slow, then speed up towards the end.
ease_in_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X0` | `X0<override>:float = external {}` |  |
| `Y0` | `Y0<override>:float = external {}` |  |
| `X1` | `X1<override>:float = external {}` |  |
| `Y1` | `Y1<override>:float = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Control points and evaluated values of ease_in_cubic_bezier_easing_function{}` → `X0=0.420000 Y0=0.000000 X1=1.000000 Y1=1.000000 @0.25=0.093465 @0.5=0.315357 @0.75=0.621862`

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Accelerate():easing_function = ease_in_cubic_bezier_easing_function{}
```
