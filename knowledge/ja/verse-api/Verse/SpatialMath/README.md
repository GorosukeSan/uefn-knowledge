# SpatialMath（/Verse.org）

> 要約: 位置・方向・回転の計算をまとめたモジュールです。距離を測る、方向を比べる、回転を作る、間を補う、といった関数が入っています。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
Scene Graphのentityを動かすときや、`GetGlobalTransform()`で読んだ位置を計算するときに使います。単位はcm、軸は前（`Forward`）・左（`Left`）・上（`Up`）です。

同じ名前のモジュールが`/UnrealEngine.com/Temporary/SpatialMath`にもありますが、そちらはv44.00で非推奨とされています。新しいコードはこちらで書いてください。使い分けと変換は[もう一方のSpatialMath](../../UnrealEngine/SpatialMath/README.md)にまとめました。

## やりたいことから選ぶ
| やりたいこと | 使う物 |
| --- | --- |
| 2点の距離を測る | `Distance(A, B)` |
| 高さを無視して距離を測る | `DistanceForwardLeft(A, B)` |
| 正面にいるかを調べる | `DotProduct`（下の例） |
| 左右のどちらにいるかを調べる | [CrossProduct](CrossProduct.md) |
| 相手の方を向かせる | [MakeShortestRotationBetween](MakeShortestRotationBetween.md) |
| 軸を決めて回す | [MakeRotationDegrees](MakeRotationDegrees.md) |
| 左右・上下の角度で向きを決める | [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md) |
| 2つの位置の間を求める | [Lerp](Lerp.md) |
| 2つの向きの間を求める | [Slerp](Slerp.md) |
| 2つの向きが何度ずれているかを調べる | `AngularDistanceDegrees(A, B)` |
| ずれや向きを回す・重ねる | [operator'*'](operator_mul.md) |
| 壁で跳ね返る方向を求める | `ReflectVector(Direction, Normal)` |

## 使い方
見張り役のentityが、正面にいるプレイヤーを見つけるcomponentです。距離と角度の2つで調べています。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

guard_sight_component<public> := class<final_super>(component):

    # 見える距離（cm）
    @editable
    ViewDistance:float = 1500.0

    # 正面から左右へ何度まで見えるか
    @editable
    ViewHalfDegrees:float = 60.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.5)
            if (Playspace := Entity.GetPlayspaceForEntity[]):
                for (Player : Playspace.GetPlayers(), CanSee[Player]):
                    Print("見つけた")

    CanSee(Player:player)<transacts><decides>:void =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Eye := Entity.GetGlobalTransform()
        Offset := Character.GetGlobalTransform().Translation - Eye.Translation
        Offset.Length() <= ViewDistance
        not Offset.IsAlmostZero[1.0]
        Facing := DotProduct(Eye.Rotation.GetForwardAxis(), Offset.MakeUnitVector())
        Facing >= Cos(DegreesToRadians(ViewHalfDegrees))
```

`DotProduct`は、長さ1の方向どうしに使うと、同じ向きで1、直角で0、真後ろで-1になります。`Cos`に角度を渡した値と比べれば、「正面から何度以内か」を調べられます。`ViewHalfDegrees`が60なら、左右に60度ずつ、合わせて120度の範囲です。

条件は、軽くて外れやすい距離から並べています。真上に重なっているときは方向が決まらないので、`IsAlmostZero`で先に外しています。

## 動きと注意点
- 失敗するのは、比べる関数の`IsAlmostEqual[]`・`IsAlmostZero[]`・`IsFinite[]`だけです。ほかは失敗しません。長さ0の軸で回転を作ったり、長さ0の法線で反射させたりすると、結果が`NaN`になります。`MakeShortestRotationBetween`だけは、長さ0でも「回していない回転」を返します。
- `Distance`には回転を取る形もあります。返るのは角度ではなく0〜1の値です（同じなら0、180度違いで1）。角度で考えたいなら`AngularDistanceDegrees`を使います。
- `Distance`や`DotProduct`は`<reads>`です。`<computes>`を付けた自作関数の中からは呼べません。
- 度とラジアンは名前の最後で見分けます。`Sin`や`Cos`に渡すのはラジアンなので、度で持っている値は`DegreesToRadians`で直します。
- `ReflectVector`は、向きのうち面に垂直な分だけを反対にします。法線の長さは1でなくても、裏返しでも、同じ結果になります。
- ログで見るだけなら`ToString`か、文字列の中に`{Position}`と書きます。回転は`{Axis = {Forward = …, Left = …, Up = …}, Angle = 90.000000}`のように、軸と角度（度）で出ます。v44.00では、成分の並びと空白が宣言のコメントの例と違いました。小数は6桁で丸められるので、文字列どうしの比較には使わないでください。

## 宣言
関数のページがある物は、そちらに載せています。

```verse
@vm_no_effect_token
# Returns the distance between `Rotation1` and `Rotation2`. The result will be between:
# * `0.0`, representing equivalent rotations and
# * `1.0` representing rotations which are 180 degrees apart (i.e., the shortest rotation between them is 180 degrees around some axis).
Distance<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Returns the Euclidean distance between `V1` and `V2`.
Distance<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the squared Euclidean distance between `V1` and `V2`.
DistanceSquared<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the 2-D Euclidean distance between `V1` and `V2` by ignoring the difference in `Up`.
DistanceForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the squared 2-D Euclidean distance between `V1` and `V2` by ignoring their difference in `Up`.
DistanceSquaredForwardLeft<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Returns the dot product of `V1` and `V2`.
DotProduct<public>(V1:vector3, V2:vector3)<reads><predicts>:float = external {}

# Makes a `vector3` by inverting the `SurfaceNormal` component of `Direction`.
ReflectVector<public>(Direction:vector3, SurfaceNormal:vector3)<reads><predicts>:vector3 = external {}

# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/Verse.org/SpatialMath:)IsAlmostEqual<public>(V1:vector3, V2:vector3, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `AngularDistanceRadians`.
AngularDistanceDegrees<public>(Rotation1:rotation, Rotation2:rotation)<reads><predicts>:float = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the smallest angular distance between `Rotation1` and `Rotation2` in radians.
AngularDistanceRadians<native><public>(Rotation1:rotation, Rotation2:rotation)<reads><converges><predicts>:float

# Makes the identity `rotation`.
IdentityRotation<native><public>()<converges><predicts>:rotation

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` from `Axis` and `Angle` in radians using a right-handed sign convention (e.g. a positive rotation around Up takes Forward to Left).
MakeRotationRadians<native><public>(Axis:vector3, Angle:float)<reads><converges><predicts>:rotation

@available {MinUploadedAtFNVersion := 3600}
# Makes a `rotation` by applying a pre-rotation of `YawAngle` followed by `PitchAngle` and then `RollAngle`, in that order:
# * *yaw* is right-handed rotation about the Down axis,
# * *pitch* is right-handed rotation about the Right axis,
# * *roll* is right-handed rotation about the Forward axis.
MakeRotationFromYawPitchRollRadians<public>(YawAngle:float, PitchAngle:float, RollAngle:float)<reads><predicts>:rotation = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationFromEulerRadians`
MakeRotationFromEulerDegrees<public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><predicts>:rotation = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `rotation` by applying a post-rotation of `LeftAxisAngle` followed by `UpAxisAngle` and then `ForwardAxisAngle `in that order. Right-handed convention (e.g. a positive rotation around Up takes +Forward to Left).
MakeRotationFromEulerRadians<native><public>(LeftAxisAngle:float, UpAxisAngle:float, ForwardAxisAngle:float)<reads><converges><predicts>:rotation

# Returns the left-handed cross product of `V1` and `V2`.
CrossProductLeftHanded<public>(V1:vector3, V2:vector3)<reads><predicts>:vector3 = external {}

# Returns radians from `Degrees`.
DegreesToRadians<public>(Degrees:float)<reads><predicts>:float = external {}

# Returns degrees from `Radians`.
RadiansToDegrees<public>(Radians:float)<reads><predicts>:float = external {}

# Makes a `string` representation of `rotation` in axis/degrees format with a right-handed sign convention.
# `ToString(MakeRotationRadians(vector3{Left:=0.0, Up:=0.0, Forward:=1.0}, PiFloat/2.0))` produces the string: `"{Axis = {Left=0.000000, Up=0.000000, Forward=1.000000}, Angle = 90.000000}"`.
(/Verse.org/SpatialMath:)ToString<public>(Rotation:rotation)<reads>:string = external {}

# Makes a `string` representation of `InTransform` where the result is on the form.
# `"{Translation = {ToString(`InTransform.Translation`)}, Rotation = {ToString(`InTransform.Rotation`)}, Scale = {ToString(`InTransform.Scale`)}}".
(/Verse.org/SpatialMath:)ToString<public>(InTransform:transform)<reads>:string = external {}

# Makes a `string` representation of `V`.
(/Verse.org/SpatialMath:)ToString<public>(V:vector3)<reads><predicts>:string = external {}

# Makes a `vector3` by component-wise addition of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'+'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise subtraction of `Right` from `Left`.
(/Verse.org/SpatialMath:)operator'-'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by dividing the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise division of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by inverting the signs of `Operand`.
(/Verse.org/SpatialMath:)prefix'-'<public>(Operand:vector3)<computes><predicts>:vector3 = external {}
```

## 関数
### 距離と方向
| 関数 | 説明 |
| --- | --- |
| `Distance`、`DistanceSquared` | 2点の距離、距離の2乗。 |
| `DistanceForwardLeft`、`DistanceSquaredForwardLeft` | 高さの差を無視した距離、その2乗。 |
| `DotProduct` | 内積。2つの方向がどれだけ同じ向きかを調べる。 |
| [CrossProduct](CrossProduct.md)、`CrossProductLeftHanded` | 外積。2つの方向に垂直な方向を返す。 |
| `ReflectVector` | 面で跳ね返った方向を返す。 |
| `IsAlmostEqual` | 3成分とも、差が許した値以内なら成功する。 |

### 回転を作る・比べる
| 関数 | 説明 |
| --- | --- |
| `IdentityRotation` | 回していない回転。 |
| [MakeRotationDegrees](MakeRotationDegrees.md)、`MakeRotationRadians` | 軸と角度から作る。 |
| [MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md)、`MakeRotationFromYawPitchRollRadians` | 左右・上下・傾きの角度から作る。 |
| `MakeRotationFromEulerDegrees`、`MakeRotationFromEulerRadians` | 左・上・前の軸まわりの角度を、その順に当てて作る。 |
| [MakeShortestRotationBetween](MakeShortestRotationBetween.md) | ある方向を別の方向へ向ける、一番短い回転を作る。 |
| `AngularDistanceDegrees`、`AngularDistanceRadians` | 2つの回転のずれを、近い方の角度で返す（0〜180度）。 |

### 補間・演算子・変換
| 関数 | 説明 |
| --- | --- |
| [Lerp](Lerp.md) | 2つの位置の間を割合で求める。 |
| [Slerp](Slerp.md) | 2つの回転の間を割合で求める。 |
| [operator'*'](operator_mul.md) | 長さを変える、方向を回す、回転を重ねる。 |
| `+`、`-`、`/`、前置の`-` | 成分ごとの計算（[vector3](../vector3/README.md)）。 |
| `DegreesToRadians`、`RadiansToDegrees` | 度とラジアンを直す。0〜360度などの範囲には収めない。 |
| `ToString` | `vector3`・`rotation`・`transform`を文字列にする。 |

## 関連
- [vector3](../vector3/README.md)
- [rotation](../rotation/README.md)
- [learn: 内積で正面にいるかを調べる](https://learn.gorosuke.net/verse-math/vector/dot-product/)
