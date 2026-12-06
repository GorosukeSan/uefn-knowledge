# SpatialMath.CrossProduct

> 要約: （旧来の vector3）外積を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# Returns the cross product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)CrossProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 仕様
- 軸の意味は UE の X=前・Y=右・Z=上（左手系）なので、`X × Y = Z` は「前 × 右 = 上」。
- 片側だけ確認（v43.12 実機）: X×Y=(0,0,1)、Y×X=(0,0,-1)、X×X=0。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `X×Y / Y×X / X×X` → `XxY=(X=0.000000,Y=0.000000,Z=1.000000) YxX=(X=0.000000,Y=0.000000,Z=-1.000000) XxX=(X=0.000000,Y=0.000000,Z=0.000000)`

## 注意点
- `FromVector3(CrossProduct(A, B))` は `/Verse.org/SpatialMath` の [CrossProductLeftHanded](../../Verse/SpatialMath/CrossProductLeftHanded.md)`(FromVector3(A), FromVector3(B))` と同じになる（実機の記録と一致）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
# 3 点の面の法線（単位ベクトル）。3 点が一直線なら失敗
TriangleNormal(P0:vector3, P1:vector3, P2:vector3)<reads><decides>:vector3 =
    CrossProduct(P1 - P0, P2 - P0).MakeUnitVector[]
```
