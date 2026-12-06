# SpatialMath.FromVector3

> 要約: 位置ベクトルを `/UnrealEngine.com/Temporary/SpatialMath` と `/Verse.org/SpatialMath` の間で変換する（両方向のオーバーロード）。`(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(...)` と修飾して呼ぶ形はビルドが通らない。両方の型を混ぜずに済ませるには、変換だけの小さなファイルを作る。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
# /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 引数・戻り値
- 位置・方向用（軸の入れ替えと符号を変換する）。大きさだけの値（scale）は `FromScalarVector3` を使う（符号を反転しない）。

## 仕様
- 単位は変えない（どちらも cm）。
- UE は X=前・Y=右・Z=上（左手系）、/Verse.org は Left / Up / Forward（LUF）。右と左が逆なので Y の符号が反転する。
- 片側だけ確認（v43.12 実機と下の「デバイスを Y=800 に置くと Left=-800」）: UE (1,2,3) → (L=-2,U=3,F=1)、Verse (L=1,U=2,F=3) → (X=3,Y=-1,Z=2)。

## 実機での挙動（v43.12、ビルド）
| 書き方 | 結果 |
|---|---|
| 両方を `using` したファイルで、型を全部修飾して `FromVector3(V)` | 通る。動いた（キャラクター・デバイスの位置を Scene Graph 側へ変換できた） |

## 例（確認済み（v43.12 実機））
変換だけのファイルを分け、本体のファイルでは `/Verse.org/SpatialMath` だけを `using` する。
```verse
# spatial_conversion.verse
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/SpatialMath }

ToVerseVector(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = FromVector3(V)
ToUEVector(V:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = FromVector3(V)
ToVerseTransform(T:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = FromTransform(T)
```
```verse
# 本体（/Verse.org/SpatialMath だけ using）
Base := ToVerseTransform(GetTransform()).Translation + vector3{Up := 600.0}
if (Char.TeleportTo[ToUEVector(Target), Char.GetTransform().Rotation]) { ... }
```

## 注意点
- デバイスを UE の座標 (X=0, Y=800, Z=0) に置くと、変換後は (Left=-800, Up=0, Forward=0) になった（Y が右、Left は左なので符号が逆）。
- 拡大率（Scale）にこの関数を使うと Y の拡大率が負（鏡像）になる。拡大率は [FromScalarVector3](FromScalarVector3.md)。
- 対応する型: [vector3（UE）](../vector3/README.md) / [/Verse.org の vector3](../../Verse/vector3/README.md)。
