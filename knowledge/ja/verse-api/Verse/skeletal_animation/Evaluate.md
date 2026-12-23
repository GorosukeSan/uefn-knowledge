# skeletal_animation.Evaluate

> 要約: `InValue` のスケルトンを評価して `skeleton` を返す（`skeletal_animation` の上書き）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 実機の対象外（v44.00）: 引数の skeleton の値をユーザーのコードで作る方法が v44.00 時点で見つからない。

## 例
```verse
using { /Verse.org/SceneGraph }

Pose(A:skeletal_animation, S:skeleton):skeleton =
    A.Evaluate(S)
```
