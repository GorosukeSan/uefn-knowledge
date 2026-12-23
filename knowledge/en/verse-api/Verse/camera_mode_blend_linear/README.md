# camera_mode_blend_linear

> Summary: Linear blend between camera modes.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Linear blend between camera modes.
camera_mode_blend_linear<native><public> := class<concrete>(camera_mode_blend):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Casts between derivations of blend (linear→base / linear→pop / smootherstep→smoothstep / orbit→linear)` → `linearIsBase=t linearIsPop=f smootherIsSmooth=f orbitIsLinear=f`
