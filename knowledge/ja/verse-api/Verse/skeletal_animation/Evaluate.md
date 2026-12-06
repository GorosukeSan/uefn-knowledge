# skeletal_animation.Evaluate

> 要約: `InValue` のスケルトンを評価して `skeleton` を返す（`skeletal_animation` の上書き）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
Evaluate<native><override>(InValue:skeleton)<reads>:skeleton
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
