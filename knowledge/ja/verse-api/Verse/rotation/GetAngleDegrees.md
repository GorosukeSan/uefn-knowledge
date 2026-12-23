# rotation.GetAngleDegrees

> 要約: Degrees version of GetAngleRadians
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of GetAngleRadians
(Rotation:rotation).GetAngleDegrees<public>()<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetAngleDegrees(...)` と呼ぶ

## 仕様
- 四元数の W は -1〜1 なので、角度は **0〜2π（0〜360 度）**。q と -q は同じ回転だが、W の符号で 90 度と 270 度のように違う値になる。最短側の角度（0〜180 度）が欲しいときは `AngularDistanceRadians(IdentityRotation(), R)` を使う。
- `FMath::Acos` は入力を -1〜1 に丸めてから計算するので、W が NaN の回転では 0 を返す（NaN にならない）。
- 軸の向きは [GetAxis](GetAxis.md) と組で読む。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw 90 / 270、Up 軸 200 度、Identity の GetAngleDegrees()` → `yaw90=90.000000 yaw270=270.000000 axis200=200.000000 identity=0.000000`
- 片側だけ確認（v44.00 実機）: `別の作り方: Up 軸 90 度を 3 回重ねた R*R*R（270 度）と、179 / 181 / 359 / -181 度（180 度の前後）の GetAngleDegrees` → `compose 3x90: axis=(L=0.000000,U=1.000000,F=0.000000) deg=270.000000 | up179=179.000000 up181=181.000000 up359=359.000000 up-181=181.000000`
- 片側だけ確認（v44.00 実機）: `往復: 270 度の軸と角度を読んで同じ回転を作り直し AngularDistanceDegrees で比べる。Invert した回転と、軸を反転した 90 度も読む` → `up270: axis=(L=0.000000,U=1.000000,F=0.000000) deg=270.000000 | rebuild(axis,deg) distanceDeg=0.000000 | invert: axis=(L=0.000000,U=-1.000000,F=0.000000) deg=270.000000 | axis -Up 90: axis=(L=0.000000,U=-1.000000,F=0.000000) deg=90.000000`
- 確認済み（v44.00 実機、2 方向: 作った角度との一致と、読んだ軸と角度で作り直した回転との距離 0）

## 注意点
- 角度は 0〜180 に正規化されない。Yaw 270 度は 270、Yaw -90 度は軸が反対向きの 90 を返す。
- 最短側（0〜180）の角度は [AngularDistanceDegrees](../SpatialMath/AngularDistanceDegrees.md)`(IdentityRotation(), R)`。

## 例
```verse
using { /Verse.org/SpatialMath }

# 最短側の回転量（度、0〜180）
TurnDegrees(R:rotation)<reads>:float = AngularDistanceDegrees(IdentityRotation(), R)
```
