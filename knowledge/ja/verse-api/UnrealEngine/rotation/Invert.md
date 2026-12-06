# rotation.Invert

> 要約: （旧来の rotation）逆回転を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)Invert<native><public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `rotation` の値に対して `X.Invert(...)` と呼ぶ

## 仕様
- `R.RotateBy(R.Invert())` と `R.Invert().RotateBy(R)` はどちらも単位回転。
- `<transacts>`（`/Verse.org` 版は `<reads><converges>`）。
- 片側だけ確認（実機）: `Invert` の Yaw/Pitch/Roll（-31.5667, -17.2294, 10.3141）が実機記録の値と一致。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw30+Pitch20 の Invert の YawPitchRoll、元と RotateBy した結果` → `invert=(-31.566704,-17.229397,10.314105) A.RotateBy(inv)=(0.000000,0.000000,0.000000) inv(A(X))=(X=1.000000,Y=0.000000,Z=-0.000000)`

## 注意点
- 逆回転の Yaw/Pitch/Roll は元の符号を反転したものにはならない（Yaw30 + Pitch20 の逆が (-31.6, -17.2, 10.3)）。オイラー角を反転して作り直さない。
- `/Verse.org/SpatialMath` 版: [../../Verse/rotation/Invert.md](../../Verse/rotation/Invert.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExInvert(R:rotation)<transacts>:rotation =
    R.Invert()
```
