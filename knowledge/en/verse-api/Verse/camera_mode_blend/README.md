# camera_mode_blend

> Summary: Configurable blend between two camera modes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Configurable blend between two camera modes.
camera_mode_blend<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Behavior in the editor
- v44.00: `Create each camera_mode_blend and tell the kind by casting` → `base=base pop=pop linear=linear smooth=smoothstep smoother=smootherstep orbit=orbit`
