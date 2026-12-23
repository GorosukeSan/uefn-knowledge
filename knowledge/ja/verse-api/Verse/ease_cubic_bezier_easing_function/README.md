# ease_cubic_bezier_easing_function

> 要約: ゆっくり始まり、速くなり、ゆっくり終わるイージング（制御点の既定値）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
ease_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
    X0<override>:float = external {}

    Y0<override>:float = external {}

    X1<override>:float = external {}

    Y1<override>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `X0` | `X0<override>:float = external {}` |  |
| `Y0` | `Y0<override>:float = external {}` |  |
| `X1` | `X1<override>:float = external {}` |  |
| `Y1` | `Y1<override>:float = external {}` |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ease_cubic_bezier_easing_function{} の制御点と評価値` → `X0=0.250000 Y0=0.100000 X1=0.250000 Y1=1.000000 @0.25=0.408511 @0.5=0.802403 @0.75=0.960459`

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Soft():easing_function = ease_cubic_bezier_easing_function{}
```
