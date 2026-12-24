# keyframed_movement_delta

> Summary: Represents a change in pose and scale over a duration.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Represents a change in pose and scale over a duration.
keyframed_movement_delta<native><public> := class<final><concrete>:
    @editable
    # Represents a change in the transform relative to the previous keyframe or initial animation position. Translation and Scale are interpreted additively.
    Transform<native><public>:(/Verse.org/SpatialMath:)transform = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    # Duration of this keyframe in seconds.
    Duration<native><public>:float = external {}

    @editable
    # Easing function to use for playback.
    (/Verse.org/SceneGraph/KeyframedMovement/keyframed_movement_delta:)Easing<native><public>:easing_function = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Transform` `@editable` | `Transform<native><public>:(/Verse.org/SpatialMath:)transform = external {}` | Represents a change in the transform relative to the previous keyframe or initial animation position. Translation and Scale are interpreted additively. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Duration of this keyframe in seconds. |
| `Easing` `@editable` | `(/Verse.org/SceneGraph/KeyframedMovement/keyframed_movement_delta:)Easing<native><public>:easing_function = external {}` | Easing function to use for playback. |

## How to use it
One segment of the array you pass to `SetKeyframes` on `keyframed_movement_component`. It holds how far to move from the end of the previous segment, not a destination. To go up 1 m and come back, line up two segments with `Up := 100.0` and `Up := -100.0`.

## Behavior and notes
When you write `Transform`, also write `Scale := vector3{}`. `Scale` is additive too, so leaving it out adds the `transform` default of 1. In v44.00, playing such a segment on a cube of scale 1 doubled its size. If you leave out `Transform` altogether, the change in `Scale` is 0.

`Duration` defaults to 0 seconds, so always set how long the move takes.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

MakeStep(UpCm:float, Seconds:float):keyframed_movement_delta =
    keyframed_movement_delta:
        # Left out, Scale adds 1 and the object doubles in size
        Transform := transform{Translation := vector3{Up := UpCm}, Scale := vector3{}}
        Duration := Seconds
        Easing := ease_out_cubic_bezier_easing_function{}
```
