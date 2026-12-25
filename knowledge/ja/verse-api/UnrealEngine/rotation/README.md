# rotation
> 要約: 向きや回転を表す、古い方の型です。古いコードを読むときと、`/Verse.org/SpatialMath`の[rotation](../../Verse/rotation/README.md)へ書き直すときに使うページです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 使いどころ
`fort_character.GetViewRotation()`や`GetTransform().Rotation`が返すのがこの型です。v44.00からは`GetGlobalViewTransform()`と`GetGlobalTransform()`で新しい型を受け取れるので、新しく書くコードには出てきません。

残っている値を1か所で変換したいだけなら、[FromRotation](../SpatialMath/README.md)を使います。

## 使い方
「見ている方向から右へ30度ずらした向き」を、古い型と新しい型で書き比べます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 古い書き方
OldAimToRight(Character:fort_character, Degrees:float):vector3 =
    View := Character.GetViewRotation()
    View.ApplyYaw(DegreesToRadians(Degrees)).GetLocalForward()
```

新しい型には`ApplyYaw`のような関数がありません。回す分を先に作って、`*`でつなぎます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SpatialMath }

# 見ている方向から右へ Degrees 度ずらした方向（長さ1）を返す
AimToRight(Character:fort_character, Degrees:float):vector3 =
    View := Character.GetGlobalViewTransform().Rotation
    Turn := MakeRotationFromYawPitchRollDegrees(Degrees, 0.0, 0.0)
    (Turn * View).GetForwardAxis()
```

`Turn * View`のように、回す分を左に書くと「自分から見た右」、右に書くと「ワールドの上の軸で右」です。`ApplyYaw`は前者なので、左に書いています。

## 書き直すときの対応
角度の引数は、`MakeRotationFromYawPitchRollDegrees`以外、どれもラジアンです。`D`は、`MakeRotationFromYawPitchRollDegrees`で作った回転を表します。

| 古い型 | `/Verse.org`の型 | 回る向き |
| --- | --- | --- |
| `A.ApplyYaw(角度)`、`A.ApplyLocalRotationZ(角度)` | `D * A` | 正で右を向く |
| `A.ApplyPitch(角度)` | `D * A` | 正で上を向く |
| `A.ApplyRoll(角度)` | `D * A` | 正で右側が下がる |
| `A.ApplyLocalRotationY(角度)` | `D * A` | 正で**下**を向く |
| `A.ApplyWorldRotationZ(角度)` | `A * D` | 正で右を向く |
| `A.ApplyWorldRotationY(角度)`、`A.ApplyWorldRotationX(角度)` | `A * D` | Pitch・Rollとは**符号が逆** |
| `A.RotateBy(B)` | `A * B` | |
| `A.UnrotateBy(B)` | `A * B.Invert()` | |
| `R.RotateVector(V)` | `V * R` | |
| `R.UnrotateVector(V)` | `V * R.Invert()` | |
| `GetLocalForward()` | `GetForwardAxis()` | |
| `GetLocalRight()` | `-GetLeftAxis()` | |
| `GetLocalUp()` | `GetUpAxis()` | |
| `GetAngle()` | `GetAngleRadians()` | |
| `GetYawPitchRollDegrees()`の`Angles[0]` | 同じ名前で、`Angles(0)` | |

間違えやすいのは上下です。`ApplyPitch`は正で上、`ApplyLocalRotationY`は正で下を向くので、`ApplyLocalRotationY(角度)`は`ApplyPitch(-角度)`と同じ回転になります。`D`に渡すPitchも、正が上です。

## 動きと注意点
### 角度の読み戻し
`GetYawPitchRollDegrees()`は`[]float`を返します。取り出しは`Angles[0]`のように失敗することがある書き方になります。新しい方が返すのはタプルなので、`(0)`で読めます。

YawとRollは-180〜180、Pitchは-90〜90に直されて返ります。Yaw 200は-160、Pitch 100は(180, 80, -180)でした（v44.00）。作ったときの数がそのまま返るとは考えないでください。

真上や真下を向いてPitchが±90の近くになると、同じ向きをYawとRollの違う組み合わせで表せます。わずかに動いただけで数が大きく変わるので、向きを比べたり補間したりするのに、読み戻した角度は使わないようにします。

`GetAngle()`は0〜πに収まりません。上の軸で300度回した回転は300度が返り、-60度なら、軸が逆向きの60度になります（v44.00）。2つの向きのずれを知りたいときは、引き算ではなく`AngularDistance`で調べます。

### 逆の回転
逆の回転は`Invert()`で作ります。Yaw 30・Pitch 20の逆は、Yaw -31.6・Pitch -17.2・Roll 10.3で、符号を反転した値にはなりません。角度の符号を変えて作り直すと、元に戻らない向きになります。

### 回していない回転
`GetAxis()`は、回していない回転でも+Xを返します。回っているかどうかは`GetAngle()`で調べてください。

## 宣言
```verse
@editable
@import_as("/Script/EpicGamesTemporary.FVerseRotation_Deprecated")
# An abstract representation of an orientation change in 3d-space.
(/UnrealEngine.com/Temporary/SpatialMath:)rotation<native><public> := struct<concrete>:

# Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyYaw<native><public>(YawRightRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyPitch<native><public>(PitchUpRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyRoll<native><public>(RollClockwiseRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationY<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyLocalRotationZ<public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation = external {}

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationX<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationY<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).ApplyWorldRotationZ<native><public>(AngleRadians:float)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`.
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateBy<native><public>(AdditionalRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = RotateBy(UnrotateBy(InitialRotation, RotationToRemove), RotationToRemove). This is equivalent to RotateBy(InitialRotation, InvertRotation(RotationToRemove))
(InitialRotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateBy<native><public>(RotationToRemove:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

@vm_no_effect_token
# Makes a `vector3` by applying `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).RotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

@vm_no_effect_token
# Makes a `vector3` by applying the inverse of `Rotation` to `Vector`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).UnrotateVector<native><public>(Vector:(/UnrealEngine.com/Temporary/SpatialMath:)vector3)<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)Invert<native><public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

# Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=1.0, Y:=0.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalForward<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a unit `vector3` pointing in the the local space *right* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=1.0, Z:=0.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalRight<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

# Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates.
# This is equivalent to: `RotateVector(Rotation, vector3{X:=0.0, Y:=0.0, Z:=1.0})`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetLocalUp<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3 = external {}

@vm_no_effect_token
# Makes an `[]float` with three elements:
# * *yaw* degrees of `rotation`
# * *pitch* degrees of `rotation`
# * *roll* degrees of `rotation`
# using the conventions of `MakeRotationFromYawPitchRollDegrees`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetYawPitchRollDegrees<native><public>()<reads>:[]float

@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation`.
# If `rotation` is nearly identity, this will return the +X axis. See also `GetAngle`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)GetAxis<native><public>()<reads>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

@vm_no_effect_token
# Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).GetAngle<native><public>()<reads>:float

# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation).(/UnrealEngine.com/Temporary/SpatialMath:)IsFinite<native><public>()<decides><converges>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `ApplyYaw`、`ApplyPitch`、`ApplyRoll`（拡張） | 自分の軸で、左右・上下・傾きを足した回転を返す。 |
| `ApplyLocalRotationY`、`ApplyLocalRotationZ`（拡張） | 自分の右・上の軸で回転を足す。 |
| `ApplyWorldRotationX`、`ApplyWorldRotationY`、`ApplyWorldRotationZ`（拡張） | ワールドの軸で回転を足す。 |
| `RotateBy`、`UnrotateBy`（拡張） | 別の回転を足す、取り除く。 |
| `RotateVector`、`UnrotateVector`（拡張） | 方向を回す、逆に回して「この向きから見た方向」に直す。 |
| `Invert`（拡張） | 逆の回転を返す。 |
| `GetLocalForward`、`GetLocalRight`、`GetLocalUp`（拡張） | 回した後の前・右・上の方向を、長さ1で返す。 |
| `GetYawPitchRollDegrees`（拡張） | 左右・上下・傾きの角度（度）を、3つの配列で返す。 |
| `GetAxis`、`GetAngle`（拡張） | 回転の軸、軸まわりの角度（ラジアン）を返す。 |
| `IsFinite`（拡張） | `NaN`や`Inf`を含まなければ、その回転を返す。含めば失敗する。 |

## 関連
- [rotation（/Verse.org）](../../Verse/rotation/README.md)
- [operator'*'（回転を当てる順番）](../../Verse/SpatialMath/operator_mul.md)
- [2つのSpatialMathの変換と移行](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)
