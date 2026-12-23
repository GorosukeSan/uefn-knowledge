# ease_cubic_bezier_easing_function

> Summary: `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
ease_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- Partially verified (v44.00, in the editor): `Control points and evaluated values of ease_cubic_bezier_easing_function{}` → `X0=0.250000 Y0=0.100000 X1=0.250000 Y1=1.000000 @0.25=0.408511 @0.5=0.802403 @0.75=0.960459`

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Soft():easing_function = ease_cubic_bezier_easing_function{}
```
