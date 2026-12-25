# rotation

> 要約: 向きや「どれだけ回すか」を表す値。中の数字は直接見えないので、作る関数で組み立て、読む関数で角度や軸に戻します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
`transform`の`Rotation`や、`TeleportTo`の向きに渡す型です。「北を向いている」という向きも、「左へ90度回す」という動きも、同じ`rotation`で表します。

作り方は、分かっている物で選びます。

| 分かっている物 | 作り方 |
| --- | --- |
| どの軸で何度回すか | [MakeRotationDegrees](../SpatialMath/MakeRotationDegrees.md) |
| 左右・上下・傾きの角度 | [MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md) |
| 向けたい方向 | [MakeShortestRotationBetween](../SpatialMath/MakeShortestRotationBetween.md) |
| 回さない | `IdentityRotation()` |

## 角度の正の向き
作り方によって、正の角度で回る向きが違います。上下の軸で左右に回すときが、一番間違えやすい所です。

| 書き方 | 正の角度で |
| --- | --- |
| `MakeRotationDegrees(vector3{Up := 1.0}, 90.0)` | 左を向く |
| `MakeRotationFromYawPitchRollDegrees(90.0, 0.0, 0.0)` | 右を向く |
| `MakeRotationDegrees(vector3{Left := 1.0}, 90.0)` | 下を向く |
| `MakeRotationFromYawPitchRollDegrees(0.0, 90.0, 0.0)` | 上を向く |

前後の向きは符号を間違えても同じに見えるので、確かめるときは左右に向けてください。1つのファイルでは、どちらかの作り方にそろえておくのがオススメです。

## 使い方
今の向きを基準に、扉を左へ開くcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# シーンに1回だけ入れる物の例。外して入れ直すと、そのときの向きから、また開く
swing_door_component<public> := class<final_super>(component):

    # 正の角度で左へ開く（180度未満）
    @editable
    OpenDegrees:float = 90.0

    @editable
    OpenSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        Closed := Entity.GetLocalTransform().Rotation
        OpenTurn := MakeRotationDegrees(vector3{Up := 1.0}, OpenDegrees)
        TurnOverTime(Closed, OpenTurn * Closed)

    TurnOverTime(From:rotation, To:rotation)<suspends>:void =
        StartTime := GetSimulationElapsedTime()
        Duration := Max(OpenSeconds, 0.1)
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / Duration, 0.0, 1.0)
            Current := Entity.GetLocalTransform()
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := Slerp(From, To, Ratio)
                Scale := Current.Scale
            Entity.SetLocalTransform(NewTransform)
            if (Ratio >= 1.0):
                break
            Sleep(0.0)
```

`OpenTurn * Closed`のように、回転どうしは`*`でつなげます。左に書いた方が先に適用されるので、「扉自身の軸で開いてから、元の向きへ回す」という意味になります。レベルで扉がどちらを向いていても、同じように開きます。

途中の向きは[Slerp](../SpatialMath/Slerp.md)で求めています。

## 読み戻し
- 向いている方向が欲しいなら`GetForwardAxis()`です。長さ1の`vector3`が返るので、距離を掛ければ「正面の位置」になります。左は`GetLeftAxis()`、上は`GetUpAxis()`で、右は`-GetLeftAxis()`と書きます。
- 角度が欲しいなら[GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)です。
- 回す量と軸に分けたいなら、`GetAngleDegrees()`と`GetAxis()`を組で使います。角度は0〜360度で返り、270度で作った回転は90度に直されず、270のままです。負の角度で作ると、軸の向きが逆になって、角度は正の数で返ります。
- 2つの向きが何度ずれているかは、`AngularDistanceDegrees(A, B)`で調べます。こちらは近い方の角度なので、0〜180度です。

## 動きと注意点
- 同じ向きかどうかを`=`で調べないでください。見た目が同じ向きでも、作り方が違うと一致しないことがあります。軸と角度で360度回した回転は、回していない`IdentityRotation()`と`=`で一致しません。`AngularDistanceDegrees(A, B) < 1.0`のように、許す角度を決めて比べます。
- 逆の回転は`Invert()`です。AからBへの回転は`A.Invert() * B`で求められます。
- 長さ0の軸で作ると、失敗せずに中身が`NaN`の回転になります。この回転でも`GetAngleDegrees()`は普通の数を返すことがあるので、角度では見分けられません。軸を計算で作る場合は、`Rotation.IsFinite[]`が成功することを確かめてから使います。
- 回していない回転の`GetAxis()`は、v44.00では`-Forward`でした。digestの説明では`+Forward`なので、軸の値で「回していない」を判定せず、`AngularDistanceDegrees(IdentityRotation(), R)`が小さいかで調べます。
- `GetEulerDegrees()`は、左・上・前の軸まわりの角度を返します。上の軸がちょうど±90度のときは残りの2つが0で返ります。左や前の軸にも角度を付けていた場合、返った値で作り直しても元の向きに戻りません。保存や編集に使うなら`GetYawPitchRollDegrees()`を選びます。
- セーブデータには直接入れられません。
- `/UnrealEngine.com/Temporary/SpatialMath`の`rotation`は別の型です（[2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)）。

## 宣言
```verse
@import_as("/*.FVRotation")
# An abstract representation of an orientation change in 3d-space.
rotation<native><public> := struct<concrete><predicts><uht_comparable>:
```

拡張関数:

```verse
# Makes a unit `vector3` pointing in the *forward* rotated direction.
# This is equivalent to: `vector3{Forward:=1.0, Left:=0.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetForwardAxis<public>()<reads><predicts>:vector3 = external {}

# Makes a unit `vector3` pointing in the *left* rotated direction.
# This is equivalent to: `vector3{Forward:=0.0, Left:=1.0, Up:=0.0} * Rotation`.
(Rotation:rotation).GetLeftAxis<public>()<reads><predicts>:vector3 = external {}

# Makes a unit `vector3` pointing in the *up* rotated direction.
# This is equivalent to: `vector3{Forward:=0.0, Left:=0.0, Up:=1.0} * Rotation`.
(Rotation:rotation).GetUpAxis<public>()<reads><predicts>:vector3 = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)

@available {MinUploadedAtFNVersion := 3600}
# Makes a `tuple(float, float, float)` with three elements:
# * *yaw* of `rotation` in radians
# * *pitch* of `rotation` in radians
# * *roll* of `rotation` in radians
# using the conventions of `MakeRotationFromYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollRadians<public>()<reads><predicts>:tuple(float, float, float) = external {}

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `GetEulerRadians`.
(Rotation:rotation).GetEulerDegrees<public>()<reads><predicts>:tuple(float, float, float) = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Makes a `tuple(float, float, float)` with three elements:
# * *left axis* `rotation` in radians
# * *up axis* of `rotation` in radians
# * *forward axis* of `rotation` in radians
# using the conventions of `MakeRotationEulerRadians`.
(Rotation:rotation).GetEulerRadians<native><public>()<reads><converges><predicts>:tuple(float, float, float)

@vm_no_effect_token
# Makes a `vector3` from the axis of `rotation` for an right-handed angle.
# If `rotation` is nearly identity, this will return the +Forward axis. See also `GetAngleRadians`.
(Rotation:rotation).GetAxis<native><public>()<reads><converges><predicts>:vector3

@available {MinUploadedAtFNVersion := 3600}
# Degrees version of GetAngleRadians
(Rotation:rotation).GetAngleDegrees<public>()<reads><predicts>:float = external {}

@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Returns the radians of right-handed `rotation` around the axis of `rotation`. See also `GetAxis`.
(Rotation:rotation).GetAngleRadians<native><public>()<reads><converges><predicts>:float

@vm_no_effect_token
# Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`.
(Rotation:rotation).Invert<native><public>()<reads><converges><predicts>:rotation

# Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`.
(Rotation:rotation).(/Verse.org/SpatialMath:)IsFinite<native><public>()<decides><converges><predicts>:rotation
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetForwardAxis`、`GetLeftAxis`、`GetUpAxis` | 回した後の前・左・上の方向を、長さ1の`vector3`で返す。 |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)、`GetYawPitchRollRadians` | 左右・上下・傾きの角度を返す。 |
| `GetEulerDegrees`、`GetEulerRadians` | 左・上・前の軸まわりの角度を返す。 |
| `GetAxis` | 回転の軸を返す。 |
| `GetAngleDegrees`、`GetAngleRadians` | 軸まわりに回した角度を返す（0〜360度）。 |
| `Invert` | 逆の回転を返す。 |
| `IsFinite` | `NaN`や`Inf`を含まなければ、その回転を返す。含めば失敗する。 |

## 関連
- [operator'*'（回転を当てる順番）](../SpatialMath/operator_mul.md)
- [learn: rotationで回転させる](https://learn.gorosuke.net/verse-math/vector/rotation/)
- [回り続ける障害物](../../../uefn/06_Samples/RotatingObstacle.md)
