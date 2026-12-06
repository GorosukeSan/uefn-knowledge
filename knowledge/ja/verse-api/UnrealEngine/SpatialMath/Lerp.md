# SpatialMath.Lerp

> 要約: （旧来の型）From と To の間を Parameter で線形補間する（0〜1 の外は外挿）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- Parameter は 0〜1 に制限されない（外は外挿）。失敗しない。
- 片側だけ確認（v43.12 実機）: 0.25 → (2.5,5,7.5)、2.0 → (20,40,60)、vector2 で -1.0 → (-1,-3)。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3 (0,0,0)→(10,20,30) を 0.25 / 2.0、vector2 を -1.0` → `v3@0.25=(X=2.500000,Y=5.000000,Z=7.500000) v3@2.0=(X=20.000000,Y=40.000000,Z=60.000000) v2@-1=(X=-1.000000,Y=-3.000000)`

## 注意点
- 回転の補間は [Slerp](Slerp.md)（こちらは 0〜1 の外で失敗する）。
- `/Verse.org/SpatialMath` の [Lerp](../../Verse/SpatialMath/Lerp.md) と同じ計算。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
Midpoint(A:vector3, B:vector3)<reads>:vector3 = Lerp(A, B, 0.5)
```
