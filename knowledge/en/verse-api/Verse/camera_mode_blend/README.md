# camera_mode_blend

> Summary: The base class for how one camera blends into another.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
`Blend` of a [camera_transition](../camera_transition/README.md) takes one of the five classes derived from this one. That page also has a table for choosing. Do not use the base class `camera_mode_blend{}` itself; name a kind such as `camera_mode_blend_linear{}`.

## How to use it
```verse
camera_transition{Blend := camera_mode_blend_smootherstep{}, Duration := 1.0}
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Configurable blend between two camera modes.
camera_mode_blend<native><public> := class<concrete>:
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Related
- [camera_transition](../camera_transition/README.md)
- [camera_component](../camera_component/README.md)
