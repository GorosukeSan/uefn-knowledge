# SpatialMath.MakeRotationRadians

> 要約: Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
MakeRotationRadians<native><public>(Axis:vector3, Angle:float)<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 角度の向きは右ねじ: +Up まわりの正の角度で Forward が Left へ回る。UE の `FQuat` は逆向きなので角度の符号を反転している。
- 軸の長さは結果に関係しない（長さ 1e-30〜1e12 でも同じ回転）。長さ 0（-0.0 を含む）の軸では 0 × Inf で四元数の X・Y・Z が NaN になり、失敗はしない。
- 角度は 360 度で巻き直さない。360 度で作ると四元数が恒等の -1 倍になり、向きは同じだが `= IdentityRotation()` は false、`GetAngleDegrees()` は 360。
- 角度が NaN・Inf なら NaN の回転。1e30 のような大きな角度は有限の回転になる。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Up 軸まわりに +π/2 の回転を F / L / U に当てる（向きの規約）` → `F->(L=1.000000,U=0.000000,F=0.000000) L->(L=0.000000,U=0.000000,F=-1.000000) U->(L=0.000000,U=1.000000,F=0.000000)`
- 片側だけ確認（v44.00 実機）: `長さ 5 の Up 軸 と 長さ 0 の軸で π/2` → `scaledAxis=(L=1.000000,U=0.000000,F=0.000000) zeroAxis=(L=NaN,U=NaN,F=NaN)`
- 片側だけ確認（v44.00 実機）: `別の API: 度版の MakeRotationDegrees で長さ 0 の軸（90 度）と、角度 0 のとき。IsFinite[] と GetAngleRadians でも見る` → `degrees wrapper zeroAxis 90deg: fwd*R=(L=NaN,U=NaN,F=NaN) notFinite angle=1.570796 | radians zeroAxis angle0: fwd*R=(L=NaN,U=NaN,F=NaN) notFinite`
- 片側だけ確認（v44.00 実機）: `境界の入力: 長さ 1e-9 / 1e-30 / 1e12 / -0.0 の軸で π/2 の回転を作り、前方ベクトルに当てる（どこから NaN になるか）` → `axis 1e-9: (L=1.000000,U=0.000000,F=0.000000) | axis 1e-30: (L=1.000000,U=0.000000,F=0.000000) | axis 1e12: (L=1.000000,U=0.000000,F=0.000000) | axis(0,0,-0.0): (L=NaN,U=NaN,F=NaN)`
- 確認済み（v44.00 実機、2 方向: ベクトルに当てた向きと、度版で作ったときの同じ挙動）
- 確認済み（v44.00 実機、三角関数で手計算したベクトルとの一致）: `度 / ラジアン版・YPR / Euler 版で作った回転を、三角関数で手計算したベクトルと比べる` → `axisDeg=1 axisRad=1 yprDeg(-35)=1 yprRad(-35)=1 eulerDeg=1 eulerRad=1`

## 注意点
- 長さ 0 の軸を渡すと、回転の成分が NaN になる（失敗はしない）。
- 長さ 0 になりうる軸（2 点の差など）を渡すときは、先に長さを確かめるか、作った回転を `IsFinite[]` で確かめる。
- 向きの角度を足し合わせていくと 360 度を超えても巻き直されない。`=` で比べず `AngularDistanceRadians` で比べる。

## 例
```verse
using { /Verse.org/SpatialMath }

# +Up まわり π/2: Forward が Left へ
QuarterTurnLeft()<reads>:rotation = MakeRotationRadians(vector3{Left:=0.0, Up:=1.0, Forward:=0.0}, PiFloat / 2.0)
```
