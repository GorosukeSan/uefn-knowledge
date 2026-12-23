# SpatialMath.DotProduct

> 要約: Returns the dot product of `V1` and `V2`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns the dot product of `V1` and `V2`.
DotProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- Inf を含むと NaN になりうる（`Inf*0` が NaN）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,2,3)・(4,5,6)` → `32.000000`

## 注意点
- `<computes>` の関数の中では使えない。必要なら成分の掛け算を自分で書く（四則演算だけなら `<computes>` で通る）。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/DotProduct](../../UnrealEngine/SpatialMath/DotProduct.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

# Target が Facing の前方 ±90 度の内側にあるか
IsInFront(Pos:vector3, Facing:vector3, Target:vector3)<reads><decides>:void =
    DotProduct(Facing, Target - Pos) > 0.0
```
