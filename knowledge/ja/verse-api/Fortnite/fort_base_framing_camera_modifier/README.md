# fort_base_framing_camera_modifier

> 要約: 対象をフレーミングするカメラモディファイアの基底クラス。`camera_modifier` を継承する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
| `TargetEntities` | `var TargetEntities<public>:[entity]float = external {}` | Targets to frame, mapping each target entity to the weight it contributes to the framing calculation. |
| `WeightedTargets` `@editable` | `var WeightedTargets<native><protected>:[]fort_weighted_target_entity = external {}` |  |
| `ShouldInitializeWithIdealFraming` `@editable` | `ShouldInitializeWithIdealFraming<native><public>:logic = external {}` | Whether to frame the target with the ideal framing immediately on the first frame. |
| `IdealFramingLocationScreenSpaceLeft` `@editable` | `var IdealFramingLocationScreenSpaceLeft<native><public>:float = external {}` | The ideal horizontal screen-space position of the target. |
| `IdealFramingLocationScreenSpaceUp` `@editable` | `var IdealFramingLocationScreenSpaceUp<native><public>:float = external {}` | The ideal vertical screen-space position of the target. |
| `ReframeDampingFactor` `@editable` | `var ReframeDampingFactor<native><public>:float = external {}` | The damping factor for how fast the framing recenters on the target. |
| `LowReframeDampingFactor` `@editable` | `var LowReframeDampingFactor<native><public>:?float = external {}` | If valid, the recentering damping factor will interpolate between LowReframeDampingFactor and ReframeDampingFactor as the target moves between the ideal target |
| `ReengageTimeSeconds` `@editable` | `var ReengageTimeSeconds<native><public>:float = external {}` | The time spent ramping up the reframing after exiting the dead zone. If set to zero or a negative value, reframing will immediately restart once the target has |
| `DisengageTimeSeconds` `@editable` | `var DisengageTimeSeconds<native><public>:float = external {}` | The time spent ramping down the reframing after entering the dead zone. If set to zero or a negative value, reframing will immediately stop once the target has |
| `TargetMovementAnticipationTimeSeconds` `@editable` | `var TargetMovementAnticipationTimeSeconds<native><public>:float = external {}` | How far ahead to look in time when attempting to anticipate the movement of the target. |
| `DeadZoneScreenSpaceLeft` `@editable` | `var DeadZoneScreenSpaceLeft<native><public>:float = external {}` | The size of the dead zone, i.e. the zone inside which the target can freely move. Sizes are expressed screen percentages around the desired framing location. |
| `DeadZoneScreenSpaceRight` `@editable` | `var DeadZoneScreenSpaceRight<native><public>:float = external {}` | The size of the dead zone, i.e. the zone inside which the target can freely move. Sizes are expressed screen percentages around the desired framing location. |
| `DeadZoneScreenSpaceTop` `@editable` | `var DeadZoneScreenSpaceTop<native><public>:float = external {}` | The size of the dead zone, i.e. the zone inside which the target can freely move. Sizes are expressed screen percentages around the desired framing location. |
| `DeadZoneScreenSpaceBottom` `@editable` | `var DeadZoneScreenSpaceBottom<native><public>:float = external {}` | The size of the dead zone, i.e. the zone inside which the target can freely move. Sizes are expressed screen percentages around the desired framing location. |
| `SoftZoneScreenSpaceLeft` `@editable` | `var SoftZoneScreenSpaceLeft<native><public>:float = external {}` | The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the |
| `SoftZoneScreenSpaceRight` `@editable` | `var SoftZoneScreenSpaceRight<native><public>:float = external {}` | The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the |
| `SoftZoneScreenSpaceTop` `@editable` | `var SoftZoneScreenSpaceTop<native><public>:float = external {}` | The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the |
| `SoftZoneScreenSpaceBottom` `@editable` | `var SoftZoneScreenSpaceBottom<native><public>:float = external {}` | The margins of the soft zone, i.e. the zone inside which the reframing will engage, in order to bring the target back towards the ideal framing position. If the |

## 挙動のまとめ
- 既定値（dolly / panning 共通）: ShouldInitializeWithIdealFraming true・理想の位置 (0.5, 0.5)・ReframeDampingFactor 10・LowReframeDampingFactor 未設定・Reengage / Disengage 1 秒・先読み 0 秒・dead zone 各辺 0.2・soft zone 各辺 0.05・TargetEntities 0 件（確認済み（v44.00 実機）: dolly と panning で同じ）。
- Verse から `Evaluate` を呼ぶと、入力の camera_state がそのまま返る（確認済み（v44.00 実機）: 直接呼ぶ方法と、汎用の `modifier_stack(camera_state)` に積んで呼ぶ方法の 2 方向で、どの fort_* modifier も効かなかった）。native の modifier はカメラの仕組みの中（director が評価するとき）でだけ働くと考えられる（未検証: カメラに積んで画面で確かめていない）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_dolly_framing_camera_modifier{} の既定値（基底の framing のフィールドを含む）` → `dolly init=t ideal=(0.500000,0.500000) damp=10.000000 low=none reengage=1.000000 disengage=1.000000 anticip=0.000000 dead=(0.200000,0.200000,0.200000,0.200000) soft=(0.050000,0.050000,0.050000,0.050000) targets=0 h=t v=t`
- 片側だけ確認（v44.00 実機）: `modifier なしのカメラ（yaw 90）を出したときの視点: GetGlobalViewTransform・GetViewLocation / GetViewRotation と、外した後` → `before=(-3000,-2000,3800)y0p0 series= (-3000,-2000,3800)y0p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 settled=(0,0,0)y90p0 cancel0.1=(245,-1829,204)y90p0 cancel1.1=(245,-1829,204)y90p0`
