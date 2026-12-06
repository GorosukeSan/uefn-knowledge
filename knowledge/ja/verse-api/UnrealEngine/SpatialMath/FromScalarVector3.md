# SpatialMath.FromScalarVector3

> 要約: 拡大率などのスカラー値の vector3 を旧来の型と Verse の型の間で変換する（FromVector3 と比べる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3600}`（v36.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 単位は変えない（どちらも cm、拡大率は倍率のまま）。角度の単位変換も無い（rotation は四元数のまま渡す）。
- UE は X=前・Y=右・Z=上、/Verse.org は Left / Up / Forward（LUF）。右と左が逆なので位置は Y の符号が反転する。
- 片側だけ確認（v43.12 実機）: UE (1,2,3) → scalar (L=2,U=3,F=1)、vector (L=-2,U=3,F=1)。Verse (L=1,U=2,F=3) → scalar (X=3,Y=1,Z=2)、vector (X=3,Y=-1,Z=2)。
- `@available {MinUploadedAtFNVersion := 3600}`（FromVector3 などは 3400）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,2,3) を FromScalarVector3 / FromVector3 で両方向に` → `ue(1,2,3)->verse scalar=(L=2.000000,U=3.000000,F=1.000000) vector=(L=-2.000000,U=3.000000,F=1.000000) | verse(L=1,U=2,F=3)->ue scalar=(X=3.000000,Y=1.000000,Z=2.000000) vector=(X=3.000000,Y=-1.000000,Z=2.000000)`

## 注意点
- 拡大率（Scale）は向きを持たない大きさなので符号を反転しない。拡大率に [FromVector3](FromVector3.md) を使うと Y の拡大率が負（鏡像）になる。逆に位置にこの関数を使うと左右が入れ替わる。
- [FromTransform](FromTransform.md) は Scale にこの関数を使っている。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseScale(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = FromScalarVector3(V)
ToUEScale(V:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = FromScalarVector3(V)
```
