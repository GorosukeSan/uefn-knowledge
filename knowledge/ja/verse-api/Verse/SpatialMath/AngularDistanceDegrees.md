# SpatialMath.AngularDistanceDegrees

> 要約: Degrees version of `AngularDistanceRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `AngularDistanceRadians`.
AngularDistanceDegrees<public>(Rotation1:rotation, Rotation2:rotation)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 符号をそろえてから差を取るので W は 0 以上になり、結果は **0〜π（0〜180 度）**。q と -q（同じ回転）の差は 0。
- 2 つを入れ替えても同じ値。
- [Distance](Distance.md)（`1 - |内積|`、0〜1）とは単位が違う。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単位回転と Up 軸 270 度の差（最短なら 90）` → `90.000000`
- 確認済み（v44.00 実機、向きの内積の ArcCos・合成した回転の角度との一致）: `2 つの回転の角距離を、A.Invert() を掛けた回転の角度・向きの内積の ArcCos と比べる` → `deg vs arccos=1 rad vs composed=1 deg=75.000000`

## 注意点
- `GetAngleDegrees()` は 0〜360 を返すが、この関数は最短側の 0〜180 を返す。

## 例
```verse
using { /Verse.org/SpatialMath }

# 向きの差が 5 度以内か
IsClose(A:rotation, B:rotation)<reads>:logic =
    if (AngularDistanceDegrees(A, B) <= 5.0) then true else false
```
