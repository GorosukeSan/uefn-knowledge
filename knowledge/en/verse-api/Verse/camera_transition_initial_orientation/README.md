# camera_transition_initial_orientation

> Summary: Which way the incoming camera faces first after a switch.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
As of v44.10, no public function or field takes this value. [camera_transition](../camera_transition/README.md) only lets you set `Blend` and `Duration`. To match the direction after a switch, rotate the camera's entity in code.

| Value | First direction |
| --- | --- |
| `PreviousYawPitch` | The same direction as the previous camera |
| `PreviousAbsoluteTarget` | Toward the place the previous camera last looked at |
| `PreviousRelativeTarget` | Toward that place, shifted by how far things have moved and turned since |

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls the initial orientation of the incoming camera when a `camera_transition` starts.
camera_transition_initial_orientation<native><public> := enum<open>:
    # Orient the incoming camera in the same direction as the outgoing camera.
    PreviousYawPitch
    # Make the incoming camera point at the same target as the outgoing camera's target on its last frame.
    PreviousAbsoluteTarget
    # Make the incoming camera point at the outgoing camera's target on its last frame, offset by how much the camera's context has moved and turned since that frame.
    PreviousRelativeTarget
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Related
- [camera_transition](../camera_transition/README.md)
