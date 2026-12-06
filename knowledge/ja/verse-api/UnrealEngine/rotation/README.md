# rotation

> 要約: 3次元空間での向きの変化を抽象的に表す構造体 `rotation`。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/SpatialMath`

## 宣言
```verse
@editable
@import_as("/Script/EpicGamesTemporary.FVerseRotation_Deprecated")
# An abstract representation of an orientation change in 3d-space.
(/UnrealEngine.com/Temporary/SpatialMath:)rotation<native><public> := struct<concrete>:
```

- `@editable`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [ApplyPitch](ApplyPitch.md)（拡張） | Makes a `rotation` by applying `PitchUpRadians` of right-handed rotation around the local +Y axis to `InitialRotation`. |
| [ApplyRoll](ApplyRoll.md)（拡張） | Makes a `rotation` by applying `RollClockwiseRadians` of right-handed rotation around the local +X axis to `InitialRotat |
| [ApplyYaw](ApplyYaw.md)（拡張） | Makes a `rotation` by applying `YawRightRadians` of left-handed rotation around the local +Z axis to `InitialRotation`. |
| [ApplyWorldRotationX](ApplyWorldRotationX.md)（拡張） | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +X axis to `InitialRotation`. |
| [ApplyWorldRotationY](ApplyWorldRotationY.md)（拡張） | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Y axis to `InitialRotation`. |
| [ApplyWorldRotationZ](ApplyWorldRotationZ.md)（拡張） | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the world +Z axis to `InitialRotation`. |
| [ApplyLocalRotationY](ApplyLocalRotationY.md)（拡張） | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Y axis to `InitialRotation`. |
| [ApplyLocalRotationZ](ApplyLocalRotationZ.md)（拡張） | Makes a `rotation` by applying `AngleRadians` of left-handed rotation around the local +Z axis to `InitialRotation`. |
| [RotateBy](RotateBy.md)（拡張） | Makes a `rotation` by composing `AdditionalRotation` to `InitialRotation`. |
| [UnrotateBy](UnrotateBy.md)（拡張） | Makes a `rotation` by composing the inverse of `RotationToRemove` from `InitialRotation`. such that InitialRotation = Ro |
| [GetYawPitchRollDegrees](GetYawPitchRollDegrees.md)（拡張） | Makes an `[]float` with three elements: * *yaw* degrees of `rotation` * *pitch* degrees of `rotation` * *roll* degrees o |
| [GetAxis](GetAxis.md)（拡張） | Makes a `vector3` from the axis of `rotation`. If `rotation` is nearly identity, this will return the +X axis. See also |
| [GetAngle](GetAngle.md)（拡張） | Returns the radians of `rotation` around the axis of `rotation`. See also `GetAxis`. |
| [RotateVector](RotateVector.md)（拡張） | Makes a `vector3` by applying `Rotation` to `Vector`. |
| [UnrotateVector](UnrotateVector.md)（拡張） | Makes a `vector3` by applying the inverse of `Rotation` to `Vector`. |
| [Invert](Invert.md)（拡張） | Makes a `rotation` by inverting `Rotation` such that `ApplyRotation(Rotation, Rotation.Invert())) = IdentityRotation`. |
| [IsFinite](IsFinite.md)（拡張） | Returns `Rotation` if it does not contain `NaN`, `Inf` or `-Inf`. |
| [GetLocalForward](GetLocalForward.md)（拡張） | Makes a unit `vector3` pointing in the local space *forward* direction in world space coordinates. This is equivalent to |
| [GetLocalRight](GetLocalRight.md)（拡張） | Makes a unit `vector3` pointing in the the local space *right* direction in world space coordinates. This is equivalent |
| [GetLocalUp](GetLocalUp.md)（拡張） | Makes a unit `vector3` pointing in the local space *up* direction in world space coordinates. This is equivalent to: `Ro |

## 仕様
- 角度の引数・戻り値は、`MakeRotationFromYawPitchRollDegrees` と `GetYawPitchRollDegrees` だけ度、他（`Apply*`・`MakeRotation`・`GetAngle`）はラジアン。
### 回す関数の向き
- ApplyYaw/Pitch/Roll の向き、ApplyWorldRotationX/Z と ApplyLocalRotationY/Z の向きは、UEFN 実機記録と一致（片側だけ確認）。
- `MakeRotation(Axis, a)` は `FQuat(正規化した Axis, a)`。+Z まわりの正の角度で +X → +Y（「left-handed」と説明される約束）。Pitch と Roll だけは逆の約束（「right-handed」、内部で角度の符号を反転）。
### 合成の順
| 書き方 | 内部 | 意味 |
|---|---|---|
| `A.RotateBy(B)` | `B * A` | A の後に B をワールドの軸で |
| `A.UnrotateBy(B)` | `B⁻¹ * A` | A の後に B の逆をワールドの軸で |
| `A.ApplyYaw(a)` など | `A * D` | A のローカルの軸で D を |
| `A.ApplyWorldRotationZ(a)` など | `D * A` | ワールドの軸で D を |
### 効果
- `RotateVector`・`UnrotateVector`・`GetAxis`・`GetAngle`・`GetYawPitchRollDegrees` は `<reads>`、`IsFinite` は `<decides><converges>`。
### `/Verse.org/SpatialMath` との対応（[../../Verse/rotation/README.md](../../Verse/rotation/README.md)）
| こちら | `/Verse.org/SpatialMath` |
|---|---|
| `A.RotateBy(B)` | `A * B`（digest の説明 `v * PreRotation * PostRotation` から。突き合わせは v44.00 時点では未検証） |
| `R.RotateVector(V)` | `V * R` |
| `R.UnrotateVector(V)` | `V * R.Invert()` |
| `GetLocalForward` / `GetLocalRight` / `GetLocalUp` | `GetForwardAxis` / `-GetLeftAxis` / `GetUpAxis` |
| `GetAngle`（ラジアン） | `GetAngleRadians` / `GetAngleDegrees` |
| `GetYawPitchRollDegrees`（`[]float`） | `GetYawPitchRollDegrees`（tuple） |
| `ApplyYaw` など | v43.12 時点で同名の関数は無い |

## 注意点
- `ApplyLocalRotationY(a)` は `ApplyPitch(-a)` と同じ（符号が逆）。ローカル軸の回転を混ぜるときは向きを表で確かめる。
- 作る関数: `IdentityRotation`・`MakeRotation`・`MakeRotationFromYawPitchRollDegrees`・`MakeShortestRotationBetween`・`Slerp[]` など（[../SpatialMath/README.md](../SpatialMath/README.md)）。

## 例
```verse
using { /UnrealEngine.com/Temporary/SpatialMath }

ExFaceRight(R:rotation)<transacts>:vector3 =
    R.ApplyYaw(DegreesToRadians(90.0)).GetLocalForward()
```
