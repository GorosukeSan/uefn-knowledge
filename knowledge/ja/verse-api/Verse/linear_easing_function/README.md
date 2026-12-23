# linear_easing_function

> 要約: 一定速度のイージング（制御点の既定値）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# `Linear` animations move at a constant speed.
linear_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- 片側だけ確認（v44.00 実機）: `linear_easing_function{} の制御点と評価値` → `X0=0.000000 Y0=0.000000 X1=1.000000 Y1=1.000000 @0.25=0.250000 @0.5=0.500000 @0.75=0.750000`

## 仕様
- `keyframed_movement_delta.Easing` の既定値。`keyframed_movement_delta{}` の `Easing.Evaluate(0.25)` は 0.25（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Plain():easing_function = linear_easing_function{}
```
