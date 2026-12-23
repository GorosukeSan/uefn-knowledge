# vector3.IsFinite

> 要約: Returns `V` if all components are finite. Fails if any of the components are not finite.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:vector3).(/Verse.org/SpatialMath:)IsFinite<public>()<computes><decides><predicts>:vector3 = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- 拡張関数: `vector3` の値に対して `X.IsFinite(...)` と呼ぶ

## 仕様
- 戻り値は入力そのもの（作り直さない）。`if (W := (A / B).IsFinite[])` のように、計算結果を確かめながら受け取れる。
- 効果は `<computes><decides>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(0,1,0) と (0,1,0)/0` → `ok fail`

## 注意点
- NaN は `=` で自分と一致してしまうので、NaN の検出にはこちらを使う。
- rotation 版は [rotation/IsFinite](../rotation/IsFinite.md)。

## 例
```verse
using { /Verse.org/SpatialMath }

# 割り算の結果が NaN / Inf なら失敗させる
SafeDiv(V:vector3, D:float)<computes><decides>:vector3 = (V / D).IsFinite[]
```
