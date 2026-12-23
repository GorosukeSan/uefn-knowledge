# cubic_bezier_parameters

> Summary: A structure for defining Bezier interpolation parameters. See https://en.wikipedia.org/wiki/B%C3%A9zier_curve for more info on Bezier curves.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/CreativeAnimation`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `X0` | `X0<native><public>:float = external {}` | X value of the P1 control point. `0.0 <= X0 <= 1.0` or an error will be generated when calling `animation_controller.SetAnimation`. |
| `Y0` | `Y0<native><public>:float = external {}` | Y value of the P1 control point. |
| `X1` | `X1<native><public>:float = external {}` | X value of the P2 control point. `0.0 <= X1 <= 1.0 or an error will be generated when calling `animation_controller.SetAnimation`. |
| `Y1` | `Y1<native><public>:float = external {}` | Y value of the P2 control point. |
