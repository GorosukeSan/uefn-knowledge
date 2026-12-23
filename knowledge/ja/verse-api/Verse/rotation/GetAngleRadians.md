# rotation.GetAngleRadians

> 要約: Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:rotation).GetAngleRadians<native><public>()<reads><converges><predicts>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `rotation` の値に対して `X.GetAngleRadians(...)` と呼ぶ

## 仕様
- 四元数の W は -1〜1 なので、角度は **0〜2π（0〜360 度）**。q と -q は同じ回転だが、W の符号で 90 度と 270 度のように違う値になる。最短側の角度（0〜180 度）が欲しいときは `AngularDistanceRadians(IdentityRotation(), R)` を使う。
- `FMath::Acos` は入力を -1〜1 に丸めてから計算するので、W が NaN の回転では 0 を返す（NaN にならない）。
- 軸の向きは [GetAxis](GetAxis.md) と組で読む。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw 90 / -90 / 270 / Identity の GetAngleRadians()` → `yaw90=1.570796 yawM90=1.570796 yaw270=4.712389 identity=0.000000`
- 片側だけ確認（v44.00 実機）: `別の作り方: MakeRotationRadians で Up 軸 1.5π、π+0.1、2π-0.1 を作って GetAngleRadians（度の GetAngleDegrees との整合も）` → `radians ctor up1.5pi: axis=(L=0.000000,U=1.000000,F=0.000000) rad=4.712389 | up(pi+0.1)=3.241593 up(2pi-0.1)=6.183185 | deg vs rad*180/pi: 270.000000 vs 270.000000`
- 片側だけ確認（v44.00 実機）: `別の作り方: 140 度を 2 回重ねた 280 度、270 度の Invert、Slerp(Identity, 270 度, 1.0) の GetAngleRadians` → `140x2 composed: axis=(L=0.000000,U=1.000000,F=0.000000) rad=4.886922 | invert of up270: axis=(L=0.000000,U=-1.000000,F=0.000000) rad=4.712389 | slerp(id, up270, 1.0): axis=(L=0.000000,U=-1.000000,F=0.000000) rad=1.570796`
- 確認済み（v44.00 実機、2 方向: 作った角度との一致と、度版の値からの換算）

## 注意点
- 角度は 0〜π に正規化されない。Yaw 270 度は 4.712389、Yaw -90 度は軸が反対向きの 1.570796 を返す。
- 最短側の角度ではない。最短側は [AngularDistanceRadians](../SpatialMath/AngularDistanceRadians.md)。
- NaN の回転でも 0 が返るので、角度だけで「回転していない」と判定しない。

## 例
```verse
using { /Verse.org/SpatialMath }

# 回転量（0〜π、最短側）
TurnAmount(R:rotation)<reads>:float = AngularDistanceRadians(IdentityRotation(), R)
```
