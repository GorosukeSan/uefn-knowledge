# SpatialMath.ToString

> 要約: （旧来の型）回転・ベクトルの文字列表現。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention.
# `ToString(MakeRotation(vector3{X:=1.0, Y:=0.0, Z:=0.0}, PiFloat/2.0))` produces the string: `"Axis: {x=1.000000,y=0.000000,z=0.000000} Angle: 90.000000"`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:string = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<computes>`: 純粋な計算

## 仕様
| 型 | 式 | 例 |
|---|---|---|
| vector3 | `"\{x={V.X},y={V.Y},z={V.Z}\}"` | `{x=1.000000,y=2.000000,z=3.000000}` |
| vector2 | `"\{x={V.X},y={V.Y}\}"` | `{x=1.000000,y=2.000000}` |
| vector2i | `"\{x={V.X},y={V.Y}\}"` | `{x=2,y=3}` |
| rotation | `"Axis: {Rotation.GetAxis()} Angle: {RadiansToDegrees(Rotation.GetAngle())}"` | `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000` |
- 片側だけ確認（v43.12 実機）: vector2i `{x=2,y=3}`、rotation `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Yaw90 の ToString` → `Axis: {x=0.000000,y=0.000000,z=1.000000} Angle: 90.000000`

## 注意点
- 同じ「右へ 90 度」でも、こちらは `Axis: {…z=1…} Angle: 90`、/Verse.org の [ToString](../../Verse/SpatialMath/ToString.md) は `{Axis = {…Up = -1…}, Angle = 90}`（右手系の約束なので軸の符号が逆）。書式（`x=` と `Forward = `、区切りの空白）も違う。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Describe(R:rotation, V:vector3, C:vector2i)<reads>:string =
    "{ToString(R)} {ToString(V)} {ToString(C)}"
```
