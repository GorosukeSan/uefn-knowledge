# fort_pop_value_camera_value_interpolation_settings

> Summary: Switches to the target value at once, with no interpolation.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/SceneGraphCameras`

## When to use it
Use it where a lagging camera is a problem, such as in an aiming game or right after teleporting the target, when players should not see the camera chase after it.

## How to use it
```verse
BoomLengthInterpolationSettings := fort_pop_value_camera_value_interpolation_settings{}
```

## Behavior and notes
- In v44.00, after moving a boom arm's target 500 cm, the camera moved in one step without passing through the positions in between.
- In `PullInterpolationSettings` of `fort_collision_push_camera_modifier`, it brings a camera that hits a wall closer at once.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A simple value interpolator that immediately "pops" to the target value.
fort_pop_value_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Related
- [Comparison of the kinds](../fort_boom_arm_camera_modifier/README.md)
