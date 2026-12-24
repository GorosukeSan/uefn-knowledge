# cubic_bezier_parameters

> Summary: Four numbers that shape how a prop speeds up and slows down, the same way as `cubic-bezier()` in CSS.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
Use it when the ready-made [InterpolationTypes](../InterpolationTypes/README.md) are not enough. This one overshoots the goal a little and comes back.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

PopOut(Travel:vector3):keyframe_delta =
    keyframe_delta:
        DeltaTransform := transform{Translation := Travel}
        Time := 0.5
        Interpolation := cubic_bezier_parameters{X0 := 0.34, Y0 := 1.56, X1 := 0.64, Y1 := 1.0}
```

Picture a graph with time across and progress up; the numbers bend the curve from 0 to 1. The easy way is to shape it in a CSS curve editor and copy the four numbers into `X0`, `Y0`, `X1` and `Y1`.

## Behavior and notes
`X0` and `X1` must be from 0 to 1. Outside that range, `SetAnimation` raises an error. `Y0` and `Y1` have no such limit; a value above 1 makes a curve that passes the target on the way.

## Declaration
```verse
# A structure for defining Bezier interpolation parameters.
# See https://en.wikipedia.org/wiki/B%C3%A9zier_curve for more info on Bezier curves.
cubic_bezier_parameters<native><public> := struct<computes>:
    # X value of the P1 control point. `0.0 <= X0 <= 1.0` or an error will be generated when calling `animation_controller.SetAnimation`.
    X0<native><public>:float = external {}

    # Y value of the P1 control point.
    Y0<native><public>:float = external {}

    # X value of the P2 control point. `0.0 <= X1 <= 1.0 or an error will be generated when calling `animation_controller.SetAnimation`.
    X1<native><public>:float = external {}

    # Y value of the P2 control point.
    Y1<native><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `X0` | `float` | First control point, time (0 to 1) |
| `Y0` | `float` | First control point, progress |
| `X1` | `float` | Second control point, time (0 to 1) |
| `Y1` | `float` | Second control point, progress |

## Related
- [InterpolationTypes](../InterpolationTypes/README.md)
- [keyframe_delta](../keyframe_delta/README.md)
