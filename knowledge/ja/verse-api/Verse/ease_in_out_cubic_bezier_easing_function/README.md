# ease_in_out_cubic_bezier_easing_function

> 要約: 始まりと終わりが対称にゆっくりなイージング（制御点の既定値）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
ease_in_out_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- 片側だけ確認（v44.00 実機）: `ease_in_out_cubic_bezier_easing_function{} の制御点と評価値` → `X0=0.420000 Y0=0.000000 X1=0.580000 Y1=1.000000 @0.25=0.129162 @0.5=0.500000 @0.75=0.870838`

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Smooth():easing_function = ease_in_out_cubic_bezier_easing_function{}
```
