# fort_base_framing_camera_modifier

> Summary: Base class for camera modifiers that frame a target.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Base class for camera modifiers that frame a target.
fort_base_framing_camera_modifier<native><public> := class<abstract>(camera_modifier):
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
