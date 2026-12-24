# vector3
> 要約: 位置や方向を、X（前）・Y（右）・Z（上）で表す古い方の型です。新しいコードでは`/Verse.org/SpatialMath`の[vector3](../../Verse/vector3/README.md)を使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 使いどころ
この型が入っている`/UnrealEngine.com/Temporary/SpatialMath`は、v44.00で非推奨とされています。いま残す理由があるのは、次の2つです。

- **公開済みのセーブデータ**: 保存したフィールドの型を新しい`vector3`に変えると、エラー3645になります。古い型のままなら読み書きできます。
- **配置済みの`@editable`**: 型を変えると、レベルで設定した値が消えます。変えるなら、先に値を控えておきます。

それ以外は、位置を読む関数を`GetGlobalTransform()`に替えれば、最初から新しい型で受け取れます。

## 使い方
保存は古い型のまま続けて、使う所だけ新しい型にする例です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 公開済みのセーブデータ。Position の型は変えない
checkpoint_save := class<final><persistable>:
    Position:SpatialMath.vector3 = SpatialMath.vector3{}

# 読み込んだ後に呼ぶ。戻り値は新しい型なので、そのまま TeleportTo に渡せる
LoadPosition(Save:checkpoint_save)<reads>:vector3 =
    SpatialMath.FromVector3(Save.Position)

# 保存する直前に呼ぶ
MakeSave(Position:vector3)<transacts>:checkpoint_save =
    OldPosition := SpatialMath.FromVector3(Position)
    checkpoint_save{Position := OldPosition}
```

変換は[FromVector3](../SpatialMath/FromVector3.md)が両方向とも引き受けます。左右の符号も直してくれるので、`Left := -Y`と自分で書く必要はありません。

## 書き直すときの対応
| 古い型 | `/Verse.org`の型 |
| --- | --- |
| `X` | `Forward` |
| `Y` | `-Left`（符号が逆） |
| `Z` | `Up` |
| `LengthXY()`、`LengthSquaredXY()` | `LengthForwardLeft()`、`LengthSquaredForwardLeft()` |
| `MakeUnitVector[]` | `MakeUnitVector()`（失敗しない） |

気を付けたいのは`MakeUnitVector`です。古い方は、長さが0に近い（3成分とも約0.00000001以下）ときと、`NaN`や`Inf`が入っているときに失敗します。新しい方は失敗せず、長さ0から`NaN`の方向ができます。`if`で受けていたコードは、`not Offset.IsAlmostZero[1.0]`のような条件を先に足してから書き直します。

## 動きと注意点
- 位置として使うときの単位はcmです。
- 距離を比べるだけなら`LengthSquared()`で足ります。`Offset.LengthSquared() < Radius * Radius`のように、比べる相手も2乗します。
- `IsAlmostZero[]`には許す差を毎回渡します。負の数を渡すと必ず失敗します。
- `V * W`と`V / W`は成分ごとの計算です。内積と外積は[モジュールの関数](../SpatialMath/README.md)にあります。

## 宣言
```verse
# 3-dimensional vector with `float` components.
(/UnrealEngine.com/Temporary/SpatialMath:)vector3<native><public> := struct<concrete><computes><persistable>:

# Makes a unit length `vector3` pointing in the same direction of `V`.
# Fails if `V.IsAlmostZero[] or not V.IsFinite[]`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)MakeUnitVector<public>()<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Returns the length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)Length<public>()<reads>:float = external {}

# Returns the squared length of `V`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)LengthSquared<public>()<computes><predicts>:float = external {}

# Returns the length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthXY<public>()<reads>:float = external {}

# Returns the squared length of `V` as if `V.Z = 0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).LengthSquaredXY<public>()<reads>:float = external {}

# Returns `V` if all components are finite.
# Fails if any of the components are not finite.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<public>()<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Succeeds when each component of `V` is within `AbsoluteTolerance` of `0.0`.
(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3).(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostZero<public>(AbsoluteTolerance:float)<computes><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `X` | `float` | 前が正。省くと0。 |
| `Y` | `float` | 右が正。省くと0。 |
| `Z` | `float` | 上が正。省くと0。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `MakeUnitVector`（拡張） | 同じ向きで長さ1の値を返す。向きが決まらなければ失敗する。 |
| `Length`、`LengthSquared`（拡張） | 長さ、長さの2乗を返す。 |
| `LengthXY`、`LengthSquaredXY`（拡張） | 高さを無視した長さ、その2乗を返す。 |
| `IsFinite`（拡張） | `NaN`や`Inf`が無ければ、その値を返す。あれば失敗する。 |
| `IsAlmostZero`（拡張） | 3成分とも、0との差が渡した値以内なら成功する。 |

## 関連
- [2つのSpatialMathの違い](../SpatialMath/README.md)
- [2つのSpatialMathの変換と移行](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
