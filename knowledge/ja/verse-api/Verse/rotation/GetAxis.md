# rotation.GetAxis

> 要約: Makes a `vector3` from the axis of `rotation` for an right-handed angle. If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation` for an right-handed angle.
# If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
(Rotation:rotation).GetAxis<native><public>()<reads><converges><predicts>:vector3
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- 拡張関数: `rotation` の値に対して `X.GetAxis(...)` と呼ぶ

## 仕様
  - `GetRotationAxis()` は四元数の (X, Y, Z) を正規化したもの。長さがほぼ 0（恒等に近い回転）のときは UE の (1, 0, 0) を返す。
- 恒等に近い回転では UE の (1,0,0) を反転するので **-Forward**（L=0, U=0, F=-1）になる。digest の説明の「+Forward」とは逆（片側だけ確認: 実機の記録）。
- 軸と角度は「角度を 0〜180 に直す」ことをしない。作ったときの軸の向きがそのまま残り、角度は [GetAngleRadians](GetAngleRadians.md) で 0〜360 度になる。-90 度で作ると軸が反転して 90 度、270 度で作ると軸はそのまま 270 度。
- 長さ 1 でない軸で作った回転でも、返る軸は長さ 1。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw +90 / Yaw -90 / Pitch +90 / Identity の GetAxis()` → `yaw90=(L=0.000000,U=-1.000000,F=0.000000) yawM90=(L=0.000000,U=1.000000,F=0.000000) pitch90=(L=-1.000000,U=0.000000,F=0.000000) identity=(L=0.000000,U=0.000000,F=-1.000000)`
- 片側だけ確認（v44.00 実機）: `軸 (L=1,U=1)（正規化前）と 60 度で作った回転の GetAxis()` → `(L=0.707107,U=0.707107,F=0.000000)`
- 片側だけ確認（v44.00 実機）: `別の作り方: 恒等回転を 軸角度 0 / Euler 0 / YPR 0 / Yaw 360 / R*R.Invert / MakeShortestRotationBetween / Slerp で作り GetAxis（ごく小さい角度も）` → `axisAngle0=(L=0.000000,U=0.000000,F=-1.000000) euler000=(L=0.000000,U=0.000000,F=-1.000000) ypr000=(L=0.000000,U=0.000000,F=-1.000000) yaw360=(L=0.000000,U=0.000000,F=-1.000000) Q*Qinv=(L=0.000000,U=0.000000,F=-1.000000) shortest(Up,Up)=(L=0.000000,U=0.000000,F=-1.000000) slerp(id,id)=(L=0.000000,U=0.000000,F=-1.000000) tiny0.001deg=(L=0.000000,U=0.000000,F=-1.000000) tiny0.00001deg=(L=0.000000,U=0.000000,F=-1.000000)`
- 片側だけ確認（v44.00 実機）: `別の方向から: Yaw 90 の軸と角度で回転を作り直して距離を見る。Up 軸 ±90 の GetAxis。前方ベクトルに当てた向きも見る` → `yaw90 axis=(L=0.000000,U=-1.000000,F=0.000000) rebuiltDistance=0.000000 | up+90 axis=(L=0.000000,U=1.000000,F=0.000000) deg=90.000000 | up-90 axis=(L=0.000000,U=-1.000000,F=0.000000) deg=90.000000 | by vector: fwd*yaw90=(L=-1.000000,U=0.000000,F=0.000000) fwd*up+90=(L=1.000000,U=0.000000,F=0.000000)`

## 注意点
- Identity の軸は (L=0, U=0, F=-1)。Yaw +90 度の軸は -Up、Yaw -90 度の軸は +Up になる。
- 恒等回転の軸は -Forward。digest の説明（+Forward）と逆なので、軸の向きで恒等かどうかを判定しない。恒等かどうかは `GetAngleDegrees()` が 0 か 360 に近いかで見る。
- 360 度の回転（四元数が -1 倍）は軸 -Forward・角度 360 を返す。

## 例
```verse
using { /Verse.org/SpatialMath }

# 軸と角度を読んで作り直す（同じ回転になる）
Rebuild(R:rotation)<reads>:rotation = MakeRotationRadians(R.GetAxis(), R.GetAngleRadians())
```
