# fort_base_framing_camera_modifier

> Summary: Base class for camera modifiers that frame a target.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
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

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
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

## Behavior summary
- Defaults (common to dolly and panning): ShouldInitializeWithIdealFraming true, ideal position (0.5, 0.5), ReframeDampingFactor 10, LowReframeDampingFactor unset, Reengage / Disengage 1 second, look-ahead 0 seconds, dead zone 0.2 per side, soft zone 0.05 per side, 0 TargetEntities (verified (v44.00, in the editor): the same for dolly and panning).
- When `Evaluate` is called from Verse, the input camera_state is returned unchanged (verified (v44.00, in the editor): no fort_* modifier had any effect in 2 ways, calling it directly and calling it stacked on the generic `modifier_stack(camera_state)`). Native modifiers are thought to work only inside the camera system (when the director evaluates them) (Unverified: not checked on screen by stacking them on a camera).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of fort_dolly_framing_camera_modifier{} (including the fields of the base framing)` → `dolly init=t ideal=(0.500000,0.500000) damp=10.000000 low=none reengage=1.000000 disengage=1.000000 anticip=0.000000 dead=(0.200000,0.200000,0.200000,0.200000) soft=(0.050000,0.050000,0.050000,0.050000) targets=0 h=t v=t`
- Partially verified (v44.00, in the editor): `The view when a camera (yaw 90) with no modifiers is shown: GetGlobalViewTransform, GetViewLocation / GetViewRotation, and after removing it` → `before=(-3000,-2000,3800)y0p0 series= (-3000,-2000,3800)y0p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 (-3000,-2000,3800)y90p0 settled=(0,0,0)y90p0 cancel0.1=(245,-1829,204)y90p0 cancel1.1=(245,-1829,204)y90p0`
