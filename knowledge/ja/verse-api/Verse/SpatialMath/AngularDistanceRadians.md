# SpatialMath.AngularDistanceRadians

> 要約: Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
AngularDistanceRadians<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 符号をそろえてから差を取るので W は 0 以上になり、結果は **0〜π（0〜180 度）**。q と -q（同じ回転）の差は 0。
- 2 つを入れ替えても同じ値。
- [Distance](Distance.md)（`1 - |内積|`、0〜1）とは単位が違う。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Identity と Yaw 90 / 270 / 180 / Identity の AngularDistanceRadians` → `yaw90=1.570796 yaw270=1.570796 yaw180=3.141593 same=0.000000`
- 確認済み（v44.00 実機、向きの内積の ArcCos・合成した回転の角度との一致）: `2 つの回転の角距離を、A.Invert() を掛けた回転の角度・向きの内積の ArcCos と比べる` → `deg vs arccos=1 rad vs composed=1 deg=75.000000`

## 注意点
- 「同じ向きか」の判定は `=` ではなくこの関数で許容値と比べる（`=` は q と -q を区別する）。

## 例
```verse
using { /Verse.org/SpatialMath }

IsSameOrientation(A:rotation, B:rotation)<reads>:logic =
    if (AngularDistanceRadians(A, B) < 0.001) then true else false
```
