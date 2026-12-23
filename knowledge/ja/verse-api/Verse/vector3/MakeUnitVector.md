# vector3.MakeUnitVector

> 要約: Makes a unit length `vector3` pointing in the same direction of `V`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a unit length `vector3` pointing in the same direction of `V`.
(V:vector3).MakeUnitVector<public>()<reads><predicts>:vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `vector3` の値に対して `X.MakeUnitVector(...)` と呼ぶ

## 仕様
- 結果:
  - 0 ベクトル → `0/0` で 3 成分とも NaN。
  - 成分が小さすぎて 2 乗の和が 0 に落ちる（約 1e-160 未満）→ 0 でない成分が ±Inf、0 の成分が NaN。
  - 成分が大きすぎて 2 乗の和が Inf になる（約 1e154 超）→ 長さが Inf で、結果は 0 ベクトル。
  - 1e-12 程度ならふつうに正規化される。
- 効果は `<reads>`（`Sqrt` が `<reads>` のため）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,0,4) と (0,0,0)` → `{Forward = 0.800000, Left = 0.600000, Up = 0.000000} zero={Forward = NaN, Left = NaN, Up = NaN}`

## 注意点
- 0 になりうる向き（2 点の差、速度など）を正規化するときは、先に `IsAlmostZero[...]` で除くか、結果を `IsFinite[]` で確かめる（例）。NaN は `=` では検出できない（NaN どうしの `=` は成功する）。
- `/UnrealEngine.com` 版から移植すると `[]` で呼んでいた `MakeUnitVector[]` が `()` になり、失敗で守られていた分岐が消える。
- UE 版は [UnrealEngine/SpatialMath](../../UnrealEngine/SpatialMath/README.md) と [UnrealEngine/vector3](../../UnrealEngine/vector3/README.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

# 長さ 0 に近いときは失敗させてから正規化する
SafeUnit(V:vector3)<reads><decides>:vector3 =
    not V.IsAlmostZero[0.00000001]
    V.MakeUnitVector().IsFinite[]
```
