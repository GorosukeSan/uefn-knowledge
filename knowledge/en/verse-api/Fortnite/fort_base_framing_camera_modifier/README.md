# fort_base_framing_camera_modifier

> Summary: The settings shared by the camera parts that keep a moving target at a set place on screen.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
This type is `abstract`, so you add one of these two.

| How it frames | Part |
| --- | --- |
| Stays in place and turns | [fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md) |
| Keeps its direction and slides | [fort_dolly_framing_camera_modifier](../fort_dolly_framing_camera_modifier/README.md) |

## How to use it
Put the targets in `TargetEntities` as pairs of an entity and a weight. For one target, use `1.0`. With several, the weights decide the center, so a boss at `2.0` and a player at `1.0` gives a framing closer to the boss.

```verse
# You can also change targets while the camera is shown
set Framing.TargetEntities = map{BossEntity => 2.0, PlayerEntity => 1.0}
```

### Three areas of the screen
What the camera does depends on where the target is on screen.

- **Dead zone** (around the ideal position): the camera does not move even if the target does. A small one makes the camera chase the center with constant small movements.
- **Outside it**: the camera brings the target back at the speed set by `ReframeDampingFactor`.
- **Beyond the soft zone** (the screen edges): the camera pulls the target back at once so it does not leave the view.

Sizes are fractions of the screen, so `0.2` is 20%. Widen the dead zone for a calmer picture, and raise `ReframeDampingFactor` to keep up with a fast target. To lead the target, set `TargetMovementAnticipationTimeSeconds` to how many seconds ahead to look.

## Behavior and notes
- By default the target is held at the center (`0.5`, `0.5`), the dead zone is `0.2` on each side, the soft zone is `0.05` from the screen edges and `ReframeDampingFactor` is `10.0`. Speeding up and slowing down at the edge of the dead zone take 1 second each, and there is no anticipation (v44.00).
- With `ShouldInitializeWithIdealFraming` set to `true` (the default), the first frame already has the ideal framing. With `false`, the camera starts from its own direction and moves to find the target.
- An empty `TargetEntities` leaves nothing to frame. To choose targets in the editor, use `WeightedTargets`.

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
| Field | Type | Description |
| --- | --- | --- |
| `TargetEntities` | `[entity]float` | The targets and their weights. |
| `WeightedTargets` `@editable` | `[]fort_weighted_target_entity` | Targets and weights chosen in the editor. |
| `ShouldInitializeWithIdealFraming` `@editable` | `logic` | Whether to start with the ideal framing. |
| `IdealFramingLocationScreenSpaceLeft` / `…Up` `@editable` | `float` | Where on screen to hold the target (horizontal / vertical). |
| `ReframeDampingFactor` `@editable` | `float` | How fast the target is brought back to the ideal position. |
| `LowReframeDampingFactor` `@editable` | `?float` | If set, the speed moves toward this value near the ideal position. `false` turns it off. |
| `ReengageTimeSeconds` `@editable` | `float` | Seconds to reach full speed after leaving the dead zone. 0 or less is immediate. |
| `DisengageTimeSeconds` `@editable` | `float` | Seconds to stop after entering the dead zone. 0 or less is immediate. |
| `TargetMovementAnticipationTimeSeconds` `@editable` | `float` | How many seconds ahead to anticipate the target's movement. |
| `DeadZoneScreenSpaceLeft` / `Right` / `Top` / `Bottom` `@editable` | `float` | The area where the target moves freely (fraction of the screen from the ideal position). |
| `SoftZoneScreenSpaceLeft` / `Right` / `Top` / `Bottom` `@editable` | `float` | The area that pulls the target back at once (fraction of the screen from the edges). |

## Related
- [fort_weighted_target_entity](../fort_weighted_target_entity/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
