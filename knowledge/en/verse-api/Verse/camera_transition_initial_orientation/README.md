# camera_transition_initial_orientation

> Summary: Controls the initial orientation of the incoming camera when a `camera_transition` starts.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Behavior summary
- Values can be compared with `=` (the same values match, different values do not) (partially verified (v44.00, in the editor)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Name the values of camera_transition_initial_orientation with case and compare with =` → `a=PreviousYawPitch b=PreviousRelativeTarget equal=f self=t`
