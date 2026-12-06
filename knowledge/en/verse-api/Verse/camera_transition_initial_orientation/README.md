# camera_transition_initial_orientation

> Summary: Controls the initial orientation of the incoming camera when a `camera_transition` starts.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls the initial orientation of the incoming camera when a `camera_transition` starts.
camera_transition_initial_orientation<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Values
```verse
PreviousYawPitch  # Orient the incoming camera in the same direction as the outgoing camera.
PreviousAbsoluteTarget  # Make the incoming camera point at the same target as the outgoing camera's target on its last frame.
PreviousRelativeTarget  # Make the incoming camera point at the outgoing camera's target on its last frame, offset by how much the camera's context has moved and turned since that frame.
```

## Notes
- Experimental (`@experimental`) feature.
