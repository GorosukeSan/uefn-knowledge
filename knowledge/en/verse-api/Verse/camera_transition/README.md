# camera_transition

> Summary: Controls how a camera mode transitions to another.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
    @editable
    # Controls how the camera transition blends between the outgoing camera and incoming camera.
    Blend<native><public>:camera_mode_blend = external {}

    @editable
    # Sets the duration of the camera transition, in seconds.
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Blend` `@editable` | `Blend<native><public>:camera_mode_blend = external {}` | Controls how the camera transition blends between the outgoing camera and incoming camera. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Sets the duration of the camera transition, in seconds. |

## Behavior summary
- Defaults: linear / 0.2 seconds (verified (v44.00, in the editor): the default of `camera_transition{}` and the default return value of GetEnterTransition).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of camera_transition{} and when Blend and Duration are specified` → `default=(blend=linear,duration=0.200000) set=(blend=smoothstep,duration=0.500000)`
- Partially verified (v44.00, in the editor): `Put -1 / 0 in Duration of camera_transition and read` → `negative=linear/-1.000000 zeroPop=pop/0.000000 orbitDriving=smootherstep`
