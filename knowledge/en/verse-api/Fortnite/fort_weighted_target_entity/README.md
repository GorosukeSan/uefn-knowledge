# fort_weighted_target_entity

> Summary: An entity to keep in frame, paired with a weight. The larger the weight, the more it pulls the center of the frame.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
List them in `WeightedTargets` of [fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md). Use two equal weights to show both sides of a duel, or a larger weight to favor the main subject.

```verse
array:
    fort_weighted_target_entity{Entity := Boss, Weight := 2.0}
    fort_weighted_target_entity{Entity := Body, Weight := 1.0}
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A target entity paired with the weight it contributes to a framing calculation.
fort_weighted_target_entity<native><public> := struct<concrete>:
    @editable
    Entity<native><public>:entity = external {}

    @editable
    Weight<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Entity` | `entity` | The subject to frame. |
| `Weight` | `float` | Its weight in the framing calculation. |
