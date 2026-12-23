# ease_in_out_cubic_bezier_easing_function

> Summary: `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
ease_in_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- Partially verified (v44.00, in the editor): `Control points and evaluated values of ease_in_out_cubic_bezier_easing_function{}` → `X0=0.420000 Y0=0.000000 X1=0.580000 Y1=1.000000 @0.25=0.129162 @0.5=0.500000 @0.75=0.870838`

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Smooth():easing_function = ease_in_out_cubic_bezier_easing_function{}
```
