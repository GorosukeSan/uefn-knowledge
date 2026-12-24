# fort_base_framing_camera_modifier

> 要約: 対象をフレーミングするカメラモディファイアの基底クラス。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base class for camera modifiers that frame a target.
fort_base_framing_camera_modifier<native><public> := class<abstract>(camera_modifier):
    # Targets to frame, mapping each target entity to the weight it contributes to the framing calculation.
    var TargetEntities<public>:[entity]float = external {}

    @editable
    var WeightedTargets<native><protected>:[]fort_weighted_target_entity = external {}

    @editable
    # Whether to frame the target with the ideal framing immediately on the first frame.
    ShouldInitializeWithIdealFraming<native><public>:logic = external {}

    @editable
    # The ideal horizontal screen-space position of the target.
    var IdealFramingLocationScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The ideal vertical screen-space position of the target.
    var IdealFramingLocationScreenSpaceUp<native><public>:float = external {}

    @editable
    # The damping factor for how fast the framing recenters on the target.
    var ReframeDampingFactor<native><public>:float = external {}

    @editable
    # If valid, the recentering damping factor will interpolate between LowReframeDampingFactor and ReframeDampingFactor as the target moves between the ideal target position and the boundaries of the hard-zone.
    # If invalid, no interpolation occurs and the damping factor is always equal to ReframeDampingFactor.
    var LowReframeDampingFactor<native><public>:?float = external {}

    @editable
    # The time spent ramping up the reframing after exiting the dead zone. If set to zero or a negative value, reframing will immediately restart once the target has exited the dead zone. Otherwise the ReframeDampingFactor will interpolate from zero to its desired value over the specified amount of seconds.
    var ReengageTimeSeconds<native><public>:float = external {}

    @editable
    # The time spent ramping down the reframing after entering the dead zone. If set to zero or a negative value, reframing will immediately stop once the target has entered the dead zone. Otherwise, the ReframeDampingFactor will interpolate towards zero over the specified amount of seconds.
    var DisengageTimeSeconds<native><public>:float = external {}

    @editable
    # How far ahead to look in time when attempting to anticipate the movement of the target.
    var TargetMovementAnticipationTimeSeconds<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceRight<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceTop<native><public>:float = external {}

    @editable
    # The size of the dead zone, i.e. the zone inside which the target can freely move.
    # Sizes are expressed screen percentages around the desired framing location.
    var DeadZoneScreenSpaceBottom<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceLeft<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceRight<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceTop<native><public>:float = external {}

    @editable
    # The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the target is outside of the soft zone, it will be forcibly and immedialy brought back to its edges, so this zone also defines the "hard" or "safe" zone of framing. Sizes are expressed in screen percentages from the edges.
    var SoftZoneScreenSpaceBottom<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `TargetEntities` | `var TargetEntities<public>:[entity]float = external {}` | 画角に収める対象。各対象の entity を、フレーミング計算に寄与する重みに対応付ける。 |
| `WeightedTargets` `@editable` | `var WeightedTargets<native><protected>:[]fort_weighted_target_entity = external {}` |  |
| `ShouldInitializeWithIdealFraming` `@editable` | `ShouldInitializeWithIdealFraming<native><public>:logic = external {}` | 最初のフレームで、すぐに理想のフレーミングで対象を捉えるかどうか。 |
| `IdealFramingLocationScreenSpaceLeft` `@editable` | `var IdealFramingLocationScreenSpaceLeft<native><public>:float = external {}` | 対象の画面上の理想の水平位置。 |
| `IdealFramingLocationScreenSpaceUp` `@editable` | `var IdealFramingLocationScreenSpaceUp<native><public>:float = external {}` | 対象の画面上の理想の垂直位置。 |
| `ReframeDampingFactor` `@editable` | `var ReframeDampingFactor<native><public>:float = external {}` | フレーミングが対象を中央に捉え直す速さを決める減衰係数。 |
| `LowReframeDampingFactor` `@editable` | `var LowReframeDampingFactor<native><public>:?float = external {}` | 有効な場合、対象が理想の位置から hard-zone の境界へ動くにつれて、捉え直しの減衰係数が LowReframeDampingFactor と ReframeDampingFactor の間で補間される。無効な場合は補間せず、減衰係数は常に ReframeDampingFactor になる。 |
| `ReengageTimeSeconds` `@editable` | `var ReengageTimeSeconds<native><public>:float = external {}` | dead zone を出た後、再フレーミングを徐々に強めるのにかける時間。0 または負の値の場合、対象が dead zone を出るとすぐに再フレーミングが再開する。それ以外の場合、ReframeDampingFactor は指定した秒数をかけて 0 から目的の値まで補間される。 |
| `DisengageTimeSeconds` `@editable` | `var DisengageTimeSeconds<native><public>:float = external {}` | dead zone に入った後、再フレーミングを徐々に弱めるのにかける時間。0 または負の値の場合、対象が dead zone に入るとすぐに再フレーミングが止まる。それ以外の場合、ReframeDampingFactor は指定した秒数をかけて 0 に向かって補間される。 |
| `TargetMovementAnticipationTimeSeconds` `@editable` | `var TargetMovementAnticipationTimeSeconds<native><public>:float = external {}` | 対象の動きを予測するときに、どれだけ先の時間を見るか。 |
| `DeadZoneScreenSpaceLeft` `@editable` | `var DeadZoneScreenSpaceLeft<native><public>:float = external {}` | dead zone（対象が自由に動ける範囲）の大きさ。大きさは、目的のフレーミング位置の周りの画面の割合で表す。 |
| `DeadZoneScreenSpaceRight` `@editable` | `var DeadZoneScreenSpaceRight<native><public>:float = external {}` | dead zone（対象が自由に動ける範囲）の大きさ。大きさは、目的のフレーミング位置の周りの画面の割合で表す。 |
| `DeadZoneScreenSpaceTop` `@editable` | `var DeadZoneScreenSpaceTop<native><public>:float = external {}` | dead zone（対象が自由に動ける範囲）の大きさ。大きさは、目的のフレーミング位置の周りの画面の割合で表す。 |
| `DeadZoneScreenSpaceBottom` `@editable` | `var DeadZoneScreenSpaceBottom<native><public>:float = external {}` | dead zone（対象が自由に動ける範囲）の大きさ。大きさは、目的のフレーミング位置の周りの画面の割合で表す。 |
| `SoftZoneScreenSpaceLeft` `@editable` | `var SoftZoneScreenSpaceLeft<native><public>:float = external {}` | soft zone（対象を理想のフレーミング位置に戻すために再フレーミングが働く範囲）の余白。対象が soft zone の外に出ると、強制的にすぐ縁まで戻されるため、この範囲はフレーミングの「hard」または「safe」な範囲も定める。大きさは画面の端からの割合で表す。 |
| `SoftZoneScreenSpaceRight` `@editable` | `var SoftZoneScreenSpaceRight<native><public>:float = external {}` | soft zone（対象を理想のフレーミング位置に戻すために再フレーミングが働く範囲）の余白。対象が soft zone の外に出ると、強制的にすぐ縁まで戻されるため、この範囲はフレーミングの「hard」または「safe」な範囲も定める。大きさは画面の端からの割合で表す。 |
| `SoftZoneScreenSpaceTop` `@editable` | `var SoftZoneScreenSpaceTop<native><public>:float = external {}` | soft zone（対象を理想のフレーミング位置に戻すために再フレーミングが働く範囲）の余白。対象が soft zone の外に出ると、強制的にすぐ縁まで戻されるため、この範囲はフレーミングの「hard」または「safe」な範囲も定める。大きさは画面の端からの割合で表す。 |
| `SoftZoneScreenSpaceBottom` `@editable` | `var SoftZoneScreenSpaceBottom<native><public>:float = external {}` | soft zone（対象を理想のフレーミング位置に戻すために再フレーミングが働く範囲）の余白。対象が soft zone の外に出ると、強制的にすぐ縁まで戻されるため、この範囲はフレーミングの「hard」または「safe」な範囲も定める。大きさは画面の端からの割合で表す。 |

## 挙動のまとめ
- 既定値（dolly / panning 共通）: ShouldInitializeWithIdealFraming true・理想の位置 (0.5, 0.5)・ReframeDampingFactor 10・LowReframeDampingFactor 未設定・Reengage / Disengage 1 秒・先読み 0 秒・dead zone 各辺 0.2・soft zone 各辺 0.05・TargetEntities 0 件（v44.00、dolly と panning で同じ）。
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（v44.00、直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法、どの fort_* modifier も効かなかった）。

## 実機での挙動
- v44.00: `fort_dolly_framing_camera_modifier{} の既定値（基底の framing のフィールドを含む）` → `dolly init=t ideal=(0.500000,0.500000) damp=10.000000 low=none reengage=1.000000 disengage=1.000000 anticip=0.000000 dead=(0.200000,0.200000,0.200000,0.200000) soft=(0.050000,0.050000,0.050000,0.050000) targets=0 h=t v=t`
- v44.00: `modifier なしのカメラ（yaw 90）を出したときの視点: GetGlobalViewTransform・GetViewLocation / GetViewRotation と、外した後` → `before=(-3000,-2000,3800)y0p0 series= (-3000,-2000,3800)y0p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 settled=(0,0,0)y90p0 cancel0.1=(245,-1829,204)y90p0 cancel1.1=(245,-1829,204)y90p0`
