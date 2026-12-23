# fort_pop_value_camera_value_interpolation_settings

> Summary: A simple value interpolator that immediately "pops" to the target value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A simple value interpolator that immediately "pops" to the target value.
fort_pop_value_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate the boom arm with pop interpolation → jump the input 1000 forward and do it again` → `popBoom first=(0.000000,0.000000,0.000000) afterPivotJump=(0.000000,0.000000,1000.000000)`
- Partially verified (v44.00, in the editor): `pop with the same motion` → `start=(300,0,0)y90p0 move: (300,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 (800,0,0)y90p0 | settled=(800,0,0)y90p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: pop` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 | settled=(0,0,200)y0p0`
