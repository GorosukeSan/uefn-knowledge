# SpatialMath.FromVector3

> 要約: 位置や方向の`vector3`を、X・Y・Zの古い型と、`Forward`・`Left`・`Up`の新しい型の間で変換する関数。両方向とも同じ名前で呼びます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 変換の結果
左右の軸だけ、符号が逆になります。単位はどちらもcmなので、大きさは変わりません。

| 渡した値 | 返る値 |
| --- | --- |
| 古い型 (X=1, Y=2, Z=3) | `Forward`=1、`Left`=-2、`Up`=3 |
| 新しい型 (Forward=3, Left=1, Up=2) | X=3、Y=-1、Z=2 |

大きさの倍率には使わないでください。横の倍率がマイナスになって裏返るので、`FromScalarVector3`を使います。

## 呼び方
1つのファイルに2つの型が出てくると、名前がぶつかりやすくなります。変換だけのファイルを1つ作って、ほかのファイルは`/Verse.org/SpatialMath`だけを`using`すると、呼ぶ側に古い型の名前を書かずに済みます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/SpatialMath }

# 古い型から新しい型へ
(OldPosition:SpatialMath.vector3).ToVerse<public>()<reads>:vector3 =
    SpatialMath.FromVector3(OldPosition)

# 新しい型から古い型へ
(Position:vector3).ToOld<public>()<reads>:SpatialMath.vector3 =
    SpatialMath.FromVector3(Position)
```

拡張関数にしておくと、`OldPosition.ToVerse()`のように書けます。`SpatialMath.`は、`/UnrealEngine.com/Temporary`を`using`したときに、このモジュールを指す名前です。何も付けない`vector3`は、`using`している`/Verse.org/SpatialMath`の型になります。

`(/UnrealEngine.com/Temporary/SpatialMath:)FromVector3(V)`と完全な名前で書くと、エラー3506になります。上の形か、`/UnrealEngine.com/Temporary/SpatialMath`を`using`して`FromVector3(V)`と呼ぶ形で書いてください。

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

## 関連
- [SpatialMath（2つの違い）](README.md)
- [2つのSpatialMathの変換と移行](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
