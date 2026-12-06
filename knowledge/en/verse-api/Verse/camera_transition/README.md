# camera_transition

> Summary: Controls how a camera mode transitions to another.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Blend` `@editable` | `Blend<native><public>:camera_mode_blend = external {}` | Controls how the camera transition blends between the outgoing camera and incoming camera. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Sets the duration of the camera transition, in seconds. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of camera_transition{} and when Blend and Duration are specified` → `default=(blend=linear,duration=0.200000) set=(blend=smoothstep,duration=0.500000)`
