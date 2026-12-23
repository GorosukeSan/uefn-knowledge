# keyframed_movement_delta

> Summary: Represents a change in pose and scale over a duration.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph/KeyframedMovement`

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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of keyframed_movement_delta{}` → `translation=(L=0.000000,U=0.000000,F=0.000000) scale=(L=0.000000,U=0.000000,F=0.000000) duration=0.000000 easeAt0.25=0.250000`
- Partially verified (v44.00, in the editor): `Another way to build: read Scale in 3 ways: specifying only Duration, explicitly Transform := transform{}, and a transform with only Translation. Also the = comparison of the default Transform and transform{}` → `only Duration: scale=(L=0.000000,U=0.000000,F=0.000000) | Transform := transform: scale=(L=1.000000,U=1.000000,F=1.000000) | Transform with only Translation: scale=(L=1.000000,U=1.000000,F=1.000000) translation=(L=0.000000,U=5.000000,F=0.000000) | default transform equals transform: false`
- Partially verified (v44.00, in the editor): `Check by behavior: play a delta with the default Transform and a delta with an explicit transform{} on a cube, and compare Scale after 0.5 seconds (does the default 0 take effect)` → `after play: default-Transform delta scale=(L=1.000000,U=1.000000,F=1.000000) | explicit transform delta scale=(L=2.000000,U=2.000000,F=2.000000)`

## Notes
- The default Scale is (0, 0, 0), not 1.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

MakeStep(UpCm:float, Seconds:float):keyframed_movement_delta =
    keyframed_movement_delta:
        Transform := transform{Translation := vector3{Up := UpCm}}
        Duration := Seconds
        Easing := ease_out_cubic_bezier_easing_function{}
```
