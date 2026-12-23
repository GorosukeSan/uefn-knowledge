# rotation.Invert

> 要約: Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:rotation).Invert<native><public>()<reads><converges><predicts>:rotation
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- 拡張関数: `rotation` の値に対して `X.Invert(...)` と呼ぶ

## 仕様
- 軸の向きが反転し、角度（`GetAngleDegrees`）は変わらない。
- `(A * B).Invert()` = `B.Invert() * A.Invert()`。
- digest の説明にある `ApplyRotation` という関数は v43.12 の digest には無い（`*` のことと読める）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `R * R.Invert() と単位回転の差` → `0.000000`
- 確認済み（v44.00 実機、ベクトルを往復させて元に戻ること・逆の角度で作った回転との距離 0）: `ベクトルに R、続けて R.Invert() を当てて元に戻るか。軸・角度の作り方で逆の角度にした回転との距離` → `vector=1 vsNegAngle=1`

## 注意点
- 組み合わせた回転の逆は順番が逆になる（`B.Invert() * A.Invert()`）。
- 相対回転「From から To へ」は `From.Invert() * To`（`From * 相対 = To`）。

## 例
```verse
using { /Verse.org/SpatialMath }

# ワールドの向き V を、R のローカルの向きに直す
ToLocal(V:vector3, R:rotation)<reads>:vector3 = V * R.Invert()
```
