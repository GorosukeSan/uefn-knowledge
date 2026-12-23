# cubic_bezier_parameters

> 要約: ベジェ補間のパラメーターを定義する構造体（3次ベジェ曲線）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X0` | `X0<native><public>:float = external {}` | X value of the P1 control point. `0.0 <= X0 <= 1.0` or an error will be generated when calling `animation_controller.SetAnimation`. |
| `Y0` | `Y0<native><public>:float = external {}` | Y value of the P1 control point. |
| `X1` | `X1<native><public>:float = external {}` | X value of the P2 control point. `0.0 <= X1 <= 1.0 or an error will be generated when calling `animation_controller.SetAnimation`. |
| `Y1` | `Y1<native><public>:float = external {}` | Y value of the P2 control point. |
