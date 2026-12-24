# SpatialMath（/UnrealEngine.com/Temporary）

> 要約: X・Y・Zの軸で計算する、古い方のSpatialMathです。今は主に、古いAPIや保存済みの値を`/Verse.org/SpatialMath`の型へ変換するために使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 使いどころ
このモジュールはv44.00で非推奨とされ、v45.00からは使うと警告が出ると告知されています。新しいコードは[/Verse.org/SpatialMath](../../Verse/SpatialMath/README.md)で書き、こちらは次のような場面に限るのがオススメです。

- `GetTransform()`のように、古い型を返すAPIの値を受け取る
- 古い`vector3`で保存したセーブデータや、配置済みの`@editable`の値を読む
- 書き直す前の古いコードを読む

以前は古い型しか受けなかった`TeleportTo`や`SpawnProp`なども、v44.00で`/Verse.org`の型を受ける形が増えました。デバイスやキャラクターの位置は`GetGlobalTransform()`で読めば、変換せずに済みます。

## 2つのSpatialMathの違い
型の名前は同じ`vector3`・`rotation`・`transform`でも、別の型です。代入や足し算はできません。

| | `/UnrealEngine.com/Temporary` | `/Verse.org` |
| --- | --- | --- |
| 前・横・上 | `X`・`Y`（右が正）・`Z` | `Forward`・`Left`（左が正）・`Up` |
| 長さの単位 | cm | cm |
| 上の軸まわりに+90度 | 右を向く | 左を向く |
| 位置を読む関数 | `GetTransform()` | `GetGlobalTransform()` |

上下の軸で回す向きも逆になる点に注意してください。`MakeRotation`の角度を、そのまま`MakeRotationDegrees`へ写すと、左右が反対に回ります。`MakeRotationFromYawPitchRollDegrees`は、どちらも右が正です。

## 使い方
型を変換する関数は4つあります。どれも両方向に使え、渡した値の型で向きが決まります。

| 変換する物 | 関数 |
| --- | --- |
| 位置・方向 | [FromVector3](FromVector3.md) |
| 大きさの倍率 | `FromScalarVector3` |
| 向き | `FromRotation` |
| 位置・向き・大きさをまとめて | `FromTransform` |

大きさだけ別の関数になっているのは、`FromVector3`が左右の符号を逆にするためです。倍率に使うと、横がマイナスの倍率になり、裏返ってしまいます。

次の例は、古い型で置いてある行き先を残したまま、処理だけを新しい型で書いたデバイスです。`@editable`の型を変えると、レベルで設定した値が引き継がれないので、使うときに変換しています。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary }
using { /Verse.org/Simulation }

old_goal_device := class(creative_device):

    @editable
    GoButton:button_device = button_device{}

    # レベルに置いた値を残すため、型は変えない
    @editable
    GoalPosition:SpatialMath.vector3 = SpatialMath.vector3{Z := 100.0}

    OnBegin<override>()<suspends>:void =
        GoButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Goal := SpatialMath.FromVector3(GoalPosition)
            Facing := Character.GetGlobalTransform().Rotation
            Moved := logic{Character.TeleportTo[Goal, Facing]}
            if (not Moved?):
                Print("移せなかった")
```

このファイルでは`/UnrealEngine.com/Temporary`だけを`using`して、`SpatialMath.`を付けて呼んでいます。2つのSpatialMathを両方`using`すると、`vector3`や`Lerp`がどちらを指すのか決まらず、コンパイルエラーになります。

## 書き直すときの対応
名前を変えるだけで済む物と、失敗のしかたや符号が変わる物があります。

| 古い書き方 | 新しい書き方 | 変わること |
| --- | --- | --- |
| `DistanceXY` | `DistanceForwardLeft` | 名前だけ |
| `AngularDistance` | `AngularDistanceRadians` | 名前だけ |
| `CrossProduct` | `CrossProductLeftHanded` | 同じ名前の`CrossProduct`は、結果の向きが逆 |
| `MakeRotation` | `MakeRotationRadians` | 軸は`FromVector3`で変換し、角度の符号を逆にする。長さ0の軸は「回転なし」ではなく`NaN`になる |
| `RotateVector`、`TransformVector` | `V * Rotation`、`V * Transform` | 書き方だけ |
| `A.RotateBy(B)` | `A * B` | 書き方だけ |
| `V.MakeUnitVector[]` | `V.MakeUnitVector()` | 長さ0で失敗せず、`NaN`になる |
| `ReflectVector[]` | `ReflectVector()` | 長さ0の法線で失敗せず、`NaN`になる |
| `Slerp[]` | `Slerp()` | 割合が0〜1の外でも失敗せず、行き過ぎる |

`[]`の付いた3つは、`()`に直すとコンパイルは通ります。ただ、失敗したときの分かれ道が無くなるので、`IsAlmostZero[]`や`Clamp`を自分で足してください。

## 動きと注意点
- `ToVector2i[]`は小数を0の方へ切り捨てます。1.6は1、-1.6は-1です。
- `TransformVector`は、大きさ・回転・移動を順に当てます。大きさを除きたい場合は`TransformVectorNoScale`を使います。
- `MakeComponentWiseDeltaRotation`は角度の成分どうしの差から回転を作る関数で、v44.10では`/Verse.org`側に同じ物がありません。
- `vector2`と`vector2i`の実体は、v44.00で`/UnrealEngine.com/Temporary/UI`へ移りました。ここにあるのは別名です（[vector2](../vector2/README.md)）。

## 宣言
変換の関数:

```verse
# /UnrealEngine.com/Temporary/SpatialMath
@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
FromVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a translation/position `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
FromVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /UnrealEngine.com/Temporary/SpatialMath to a `vector3` from /Verse.org/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/Verse.org/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
# Util function for converting a scalar `vector3` from /Verse.org/SpatialMath to a `vector3` from /UnrealEngine.com/Temporary/SpatialMath.
# Use this function when your vector indicates a magnitude on each axis but not a direction, such as when you convert a scale measurement rather than a translation or position.
FromScalarVector3<public>(InVector3:(/Verse.org/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /UnrealEngine.com/Temporary/SpatialMath to a `rotation` from /Verse.org/SpatialMath.
FromRotation<public>(InRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:(/Verse.org/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `rotation` from /Verse.org/SpatialMath to a `rotation` from /UnrealEngine.com/Temporary/SpatialMath.
FromRotation<public>(InRotation:(/Verse.org/SpatialMath:)rotation)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /UnrealEngine.com/Temporary/SpatialMath to a `transform` from /Verse.org/SpatialMath.
FromTransform<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<reads>:(/Verse.org/SpatialMath:)transform = external {}

@available {MinUploadedAtFNVersion := 3400}
# Util function for converting a `transform` from /Verse.org/SpatialMath to a `transform` from /UnrealEngine.com/Temporary/SpatialMath.
FromTransform<public>(InTransform:(/Verse.org/SpatialMath:)transform)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

回転の関数:

```verse
# Makes the identity `rotation`.
(/UnrealEngine.com/Temporary/SpatialMath:)IdentityRotation<native><public>()<converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `rotation` from `Axis` and `AngleRadians` using a left-handed sign convention (e.g. a positive rotation around +Z takes +X to +Y). If `Axis.IsAlmostZero[]`, make the identity rotation.
MakeRotation<native><public>(Axis:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AngleRadians:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `rotation` by applying `YawRightDegrees`, `PitchUpDegrees`, and `RollClockwiseDegrees`, in that order:
# * first a *yaw* about the Z axis with a positive angle indicating a clockwise rotation when viewed from above,
# * then a *pitch* about the new Y axis with a positive angle indicating 'nose up',
# * followed by a *roll* about the new X axis axis with a positive angle indicating a clockwise rotation when viewed along +X.
# Note that these conventions differ from `MakeRotation` but match `ApplyYaw`, `ApplyPitch`, and `ApplyRoll`.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeRotationFromYawPitchRollDegrees<native><public>(YawRightDegrees:float, PitchUpDegrees:float, RollClockwiseDegrees:float)<reads><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialRotation` to `FinalRotation` such that:
# `InitialRotation.RotateBy(MakeShortestRotationBetween(InitialRotation, FinalRotation)) = FinalRotation` and
# `MakeShortestRotationBetween(InitialRotation, FinalRotation)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` such that:
# `InitialVector.RotateBy(MakeShortestRotationBetween(InitialVector, Vector)) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngle()` is as small as possible.
(/UnrealEngine.com/Temporary/SpatialMath:)MakeShortestRotationBetween<native><public>(InitialVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, FinalVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a new `rotation` from the component wise subtraction of the Euler angle components in `RotationA` by
# the Euler angle components in `RotationB` and ensures the returned value is normalized.
MakeComponentWiseDeltaRotation<native><public>(RotationA:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, RotationB:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Used to perform spherical linear interpolation between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that `0.0 <= Parameter <= 1.0`.
(/UnrealEngine.com/Temporary/SpatialMath:)Slerp<native><public>(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, FinalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Parameter:float)<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Returns the 'smallest angular distance' between `Rotation1` and `Rotation2` in radians.
AngularDistance<native><public>(Rotation1:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, Rotation2:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:float

# Returns radians from `Degrees`.
(/UnrealEngine.com/Temporary/SpatialMath:)DegreesToRadians<public>(Degrees:float)<reads>:float = external {}

# Returns degrees from `Radians`.
(/UnrealEngine.com/Temporary/SpatialMath:)RadiansToDegrees<public>(Radians:float)<reads>:float = external {}
```

ベクトルの関数と演算子:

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

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Z`.
DistanceXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Z`.
DistanceSquaredXY<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:float = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:int = external {}

# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:float = external {}

# Returns the cross product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)CrossProduct<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/SpatialMath:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, SurfaceNormal:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/SpatialMath:)Lerp<public>(From:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, To:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/SpatialMath:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, AbsoluteTolerance:float)<computes><decides>:void = external {}

# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/SpatialMath:)Equals<public>(V1:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, V2:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by applying `InTransform` to `InVector`.
TransformVector<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by applying `InTransform` to `InVector` without applying `InTransform.Scale`.
TransformVectorNoScale<public>(InTransform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, InVector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/SpatialMath:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `string` representation of `rotation` in axis/degrees format with a left-handed sign convention.
# `ToString(MakeRotation(vector3{X:=1.0, Y:=0.0, Z:=0.0}, PiFloat/2.0))` produces the string: `"Axis: {x=1.000000,y=0.000000,z=0.000000} Angle: 90.000000"`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:string = external {}

# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/SpatialMath:)ToString<public>(V:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:string = external {}

# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise addition of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'+'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise subtraction of `R` from `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'-'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by component-wise multiplication of `L` and `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by multiplying the components of `R` by `L`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'*'<public>(L:float, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/SpatialMath:)vector2, Right:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector3` by dividing the components of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:float)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector3` by component-wise division of `L` by `R`.
(/UnrealEngine.com/Temporary/SpatialMath:)operator'/'<public>(L:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, R:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2 = external {}

# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector2i = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/SpatialMath:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<computes>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}
```

## 関連
- [/Verse.org/SpatialMath](../../Verse/SpatialMath/README.md)
- [2つのSpatialMathの変換と移行](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
- [learn: vector3の変換](https://learn.gorosuke.net/verse-math/vector/convert-vector3/)
