# SpatialMath.DegreesToRadians

> 要約: 度をラジアンに変える。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns radians from `Degrees`.
(/UnrealEngine.com/Temporary/SpatialMath:)DegreesToRadians<public>(Degrees:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 片側だけ確認（v43.12 実機）: 180 → 3.141593、90 → 1.570796、-360 → -6.283185。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `180 / 90 / -360 度` → `180=3.141593 90=1.570796 -360=-6.283185`

## 注意点
- `/Verse.org/SpatialMath` にも同名の [DegreesToRadians](../../Verse/SpatialMath/DegreesToRadians.md) がある。両方を `using` すると曖昧になりうるので、変換だけのファイルを分ける（[FromVector3](FromVector3.md) を参照）。
- この module で角度を受け取る関数は単位がまちまち: `MakeRotation` はラジアン、`MakeRotationFromYawPitchRollDegrees` は度、`AngularDistance` はラジアンを返す、`ToString` は度で書く。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
YawRight45()<reads>:rotation = MakeRotation(vector3{Z := 1.0}, DegreesToRadians(45.0))
```
