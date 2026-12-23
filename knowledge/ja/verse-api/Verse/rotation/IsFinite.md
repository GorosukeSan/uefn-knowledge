# rotation.IsFinite

> 要約: Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:rotation).(/Verse.org/SpatialMath:)IsFinite<native><public>()<decides><converges><predicts>:rotation
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<converges>`: 必ず終わる純粋な計算
- 拡張関数: `rotation` の値に対して `X.IsFinite(...)` と呼ぶ

## 仕様
- NaN の回転ができる主な原因: 長さ 0 の軸や Inf を含む軸で [MakeRotationRadians](../SpatialMath/MakeRotationRadians.md) を呼ぶ、角度に NaN・Inf を渡す。
- NaN の回転でも `GetAxis()` は -Forward、`GetAngleDegrees()` は有限の値（0 や 90）を返すことがあるので、確かめるにはこの関数を使う。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IdentityRotation().IsFinite[]` → `ok`
- 確認済み（v44.00 実機、NaN の回転だけ失敗し、当てたベクトルの IsFinite も失敗）: `Euler・YPR（度 / ラジアン）の読み戻しで回転を作り直し、ベクトルに当てて比べる。IsFinite は NaN の回転でも` → `eulerDeg=1 eulerRad=1 yprDeg=1 yprRad=1 finite=1 nanFinite=0 nanAngleVector=0`

## 例
```verse
using { /Verse.org/SpatialMath }

# 長さ 0 の軸などで NaN になったら作らない
MakeRotationSafe(Axis:vector3, Deg:float)<reads>:?rotation =
    if (R := MakeRotationDegrees(Axis, Deg).IsFinite[]) then option{R} else false
```
