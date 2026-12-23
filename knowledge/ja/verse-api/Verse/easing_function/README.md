# easing_function

> 要約: イージング関数の基底クラス（Evaluate で入力 0〜1 → 出力）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph/KeyframedMovement`

## 宣言
```verse
# Base class for an animation easing function.
easing_function<native><public> := class<abstract><computes><epic_internal>:
    Evaluate<native><public>(Input:float):float
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Evaluate](Evaluate.md) |  |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `easing_function として 3 種類を 0 と 1 で Evaluate` → `ends(0/1)=0.000000/1.000000 0.000000/1.000000 0.000000/1.000000 `

## 例
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

AllCurves():[]easing_function =
    array{
        linear_easing_function{},
        ease_cubic_bezier_easing_function{},
        ease_in_cubic_bezier_easing_function{},
        ease_out_cubic_bezier_easing_function{},
        ease_in_out_cubic_bezier_easing_function{}}
```
