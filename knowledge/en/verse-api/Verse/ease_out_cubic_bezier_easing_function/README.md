# ease_out_cubic_bezier_easing_function

> Summary: `EaseOut` animations start fast, then slow down towards the end.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# `EaseOut` animations start fast, then slow down towards the end.
ease_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- Partially verified (v44.00, in the editor): `Control points and evaluated values of ease_out_cubic_bezier_easing_function{}` → `X0=0.000000 Y0=0.000000 X1=0.580000 Y1=1.000000 @0.25=0.378138 @0.5=0.684643 @0.75=0.906535`

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Decelerate():easing_function = ease_out_cubic_bezier_easing_function{}
```
