# camera_mode_blend_linear

> Summary: A blend that moves between two cameras at the same speed from start to finish.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
This is what you get when `camera_transition{}` leaves `Blend` out. It is fine for a short switch of about 0.2 seconds. For a move of a second or so, the start and stop look abrupt, and `camera_mode_blend_smoothstep` suits it better.

## How to use it
```verse
camera_transition{Blend := camera_mode_blend_linear{}, Duration := 0.2}
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Linear blend between camera modes.
camera_mode_blend_linear<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Related
- [camera_transition (table for choosing)](../camera_transition/README.md)
