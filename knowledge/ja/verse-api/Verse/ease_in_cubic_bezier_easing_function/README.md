# ease_in_cubic_bezier_easing_function

> 要約: ゆっくり始まって速くなるイージング（制御点の既定値）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# `EaseIn` animations start slow, then speed up towards the end.
ease_in_cubic_bezier_easing_function<native><public> := class<final><concrete><computes>(cubic_bezier_easing_function):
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
- 片側だけ確認（v44.00 実機）: `ease_in_cubic_bezier_easing_function{} の制御点と評価値` → `X0=0.420000 Y0=0.000000 X1=1.000000 Y1=1.000000 @0.25=0.093465 @0.5=0.315357 @0.75=0.621862`

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

Accelerate():easing_function = ease_in_cubic_bezier_easing_function{}
```
