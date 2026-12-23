# SpatialMath.ToString

> 要約: Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention. `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SpatialMath`

## 宣言
```verse
# Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention.
# `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
(/Verse.org/SpatialMath:)ToString<public>(Rotation:rotation)<reads>:string = external {}

# Makes a `string` representation of `InTransform` where the result is on the form.
# `"{Translation = {ToString(`InTransform.Translation`)}, Rotation = {ToString(`InTransform.Rotation`)}, Scale = {ToString(`InTransform.Scale`)}}".
(/Verse.org/SpatialMath:)ToString<public>(InTransform:transform)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/Verse.org/SpatialMath:)ToString<public>(V:vector3)<reads><predicts>:string = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 並びは Forward → Left → Up（フィールドの宣言順 Left・Up・Forward とは違う）。
- 数値は float の文字列化と同じで小数 6 桁（1e-7 は `0.000000`、123456789.125 は `123456789.125000`）。NaN・Inf は `NaN`・`Inf`・`-Inf`。
- digest の rotation 版の説明にある例 `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"` は実際の出力と**食い違う**。実際は `{Axis = {Forward = 0.000000, Left = 0.000000, Up = 1.000000}, Angle = 90.000000}`（Forward から、`=` の前後に空白）。
- `IdentityRotation()` の文字列は `{Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}`（角度 0 のときの軸が −Forward）。回転の詳細は [rotation](../rotation/README.md)。
- 効果は 3 つとも `<reads>`。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3 と transform{} の ToString` → `v={Forward = 3.000000, Left = 1.000000, Up = 2.000000} t={Translation = {Forward = 0.000000, Left = 0.000000, Up = 0.000000}, Rotation = {Axis = {Forward = -1.000000, Left = 0.000000, Up = 0.000000}, Angle = 0.000000}, Scale = {Forward = 1.000000, Left = 1.000000, Up = 1.000000}}`

## 注意点
- ログで細かい値を見たいときは 6 桁で丸められる点に注意（差を出して大きくしてから表示する）。
- `/UnrealEngine.com` 版は [UnrealEngine/SpatialMath/ToString](../../UnrealEngine/SpatialMath/ToString.md)（X/Y/Z の形）。

## 例
```verse
using { /Verse.org/SpatialMath }

Describe(V:vector3, T:transform)<reads>:string =
    "pos={ToString(V)} tf={ToString(T)}"   # "{V}" と書いても同じ文字列
```
