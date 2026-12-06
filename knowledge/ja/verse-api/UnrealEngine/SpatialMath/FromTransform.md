# SpatialMath.FromTransform

> 要約: 旧来の transform と Verse の transform を変換する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org/SpatialMath.
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /Verse.org/SpatialMath to a `transform` from /UnrealEngine.com/Temporary/SpatialMath.
FromTransform<public>(InTransform:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 3400}`（v34.00 以降にアップロードしたプロジェクトで使える）

## 仕様
- 単位は変えない（どちらも cm、拡大率は倍率のまま）。角度の単位変換も無い（rotation は四元数のまま渡す）。
- UE は X=前・Y=右・Z=上、/Verse.org は Left / Up / Forward（LUF）。右と左が逆なので位置は Y の符号が反転する。
- 片側だけ確認（v43.12 実機）: 移動 (1,2,3)・Yaw 90・拡大 (1,2,3) → T=(L=-2,U=3,F=1)、S=(L=2,U=3,F=1)、回転は Yaw 90 のまま。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `移動 (1,2,3)・Yaw90・拡大 (1,2,3) の旧来の transform を FromTransform` → `T=(L=-2.000000,U=3.000000,F=1.000000) S=(L=2.000000,U=3.000000,F=1.000000) rot:ypr=(90.000000,0.000000,0.000000) fwd=(L=-1.000000,U=0.000000,F=0.000000)`

## 注意点
- `creative_device.GetTransform()` などの UE 側の transform を Scene Graph（`entity.SetGlobalTransform` など）に渡すときに使う。
- 対応する型: [transform（UE）](../transform/README.md) / [/Verse.org の transform](../../Verse/transform/README.md)。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }
ToVerseTransform(T:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = FromTransform(T)
ToUETransform(T:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = FromTransform(T)
```
