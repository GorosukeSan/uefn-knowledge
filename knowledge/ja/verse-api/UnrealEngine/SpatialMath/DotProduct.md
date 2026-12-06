# SpatialMath.DotProduct

> 要約: （旧来の型）内積（vector2 / vector3 / vector2i）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:int = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<computes>`: 純粋な計算

## 仕様
- 効果: float 版は `<reads>`、vector2i 版は `<computes>`（digest）。
- 片側だけ確認（v43.12 実機）: vector3 → 32、vector2 → 11、vector2i → 10。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3 (1,2,3)·(4,5,6) / vector2 (1,2)·(3,4) / vector2i (2,3)·(-1,4)` → `v3=32.000000 v2=11.000000 v2i=10`

## 注意点
- vector2i の内積は int のオーバーフローに注意（未検証）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# Target が Rot の前側（半空間）にあれば成功
IsInFront(Rot:rotation, Origin:vector3, Target:vector3)<transacts><decides>:void =
    DotProduct(Rot.GetLocalForward(), Target - Origin) > 0.0
```
