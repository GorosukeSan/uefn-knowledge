# rotation.GetAngle

> 要約: （旧来の rotation）回転軸まわりの回転角（ラジアン）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetAngle<native><public>()<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 拡張関数: `rotation` の値に対して `X.GetAngle(...)` と呼ぶ

## 仕様
- 片側だけ確認: 実機の記録（Z 300 度 → 300 度、Z -60 度 → 60 度）。
- `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Z 軸 60 度 / -60 度 / 単位回転の GetAngle（度に直す）` → `z60=60.000000 z-60=60.000000 z300=300.000000 identity=0.000000`

## 注意点
- 角度は 0〜π に正規化されない。Z 軸 -60 度は軸が反対向きの 60 度、Z 軸 300 度は 300 度を返す。
- 「どれだけ回っているか」を比べるときは、π を超えたら `2π - 角度` に直す。2 つの回転の差なら `AngularDistance`（[../SpatialMath/AngularDistance.md](../SpatialMath/AngularDistance.md)）。
- `/Verse.org/SpatialMath` 版: [../../Verse/rotation/GetAngleRadians.md](../../Verse/rotation/GetAngleRadians.md) / [GetAngleDegrees](../../Verse/rotation/GetAngleDegrees.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExAngleDeg(R:rotation)<reads>:float =
    RadiansToDegrees(R.GetAngle())
```
