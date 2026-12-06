# SpatialMath.Distance

> 要約: （旧来の型）rotation 版は 2 つの回転の「距離」（`1 - |q1·q2|`、0〜1）。vector2 / vector3 版は 2 点のユークリッド距離。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@vm_no_effect_token
# Returns the 'distance' between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float

# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Distance<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4,12) の Length / LengthXY / DistanceXY / Dot / Cross / MakeUnitVector / ゼロの MakeUnitVector` → `len=13.000000 xy=5.000000 distXY=5.000000 dot=3.000000 cross=(X=0.000000,Y=0.000000,Z=1.000000) unit=(X=0.230769,Y=0.307692,Z=0.923077) zeroUnit=fail`

## 注意点
- 角度で比べたいときは [AngularDistance](AngularDistance.md)（ラジアン）を使う。
- 距離の比較だけなら `DistanceSquared` と半径の 2 乗を比べると `Sqrt` が要らない。
- 水平距離は [DistanceXY](DistanceXY.md)。
- `/Verse.org/SpatialMath` の [Distance](../../Verse/SpatialMath/Distance.md) も rotation 版と vector3 版を持つ。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
IsWithin(A:vector3, B:vector3, Radius:float)<reads><decides>:void =
    DistanceSquared(A, B) <= Radius * Radius
```
