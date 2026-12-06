# linear_easing_function

> Summary: `Linear` animations move at a constant speed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# `Linear` animations move at a constant speed.
linear_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X0` | `X0<override>:float = external {}` |  |
| `Y0` | `Y0<override>:float = external {}` |  |
| `X1` | `X1<override>:float = external {}` |  |
| `Y1` | `Y1<override>:float = external {}` |  |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Control points and evaluated values of linear_easing_function{}` → `X0=0.000000 Y0=0.000000 X1=1.000000 Y1=1.000000 @0.25=0.250000 @0.5=0.500000 @0.75=0.750000`
