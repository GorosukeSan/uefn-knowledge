# fort_double_infinite_impulse_response_camera_value_interpolation_settings

> Summary: Double infinite impulse response filter interpolator.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Double infinite impulse response filter interpolator.
fort_double_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Pass double IIR to the boom arm and Evaluate` → `viaBoom=doubleIIR evaluated=(1.000000,2.000000,3.000000)`
- Partially verified (v44.00, in the editor): `double IIR (default) with the same motion` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: double IIR (default)` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-299)y0p0 (0,0,-298)y0p0 (0,0,-297)y0p0 (0,0,-296)y0p0 (0,0,-295)y0p0 (0,0,-294)y0p0 (0,0,-293)y0p0 (0,0,-292)y0p0 (0,0,-291)y0p0 (0,0,-290)y0p0 (0,0,-289)y0p0 (0,0,-288)y0p0 (0,0,-287)y0p0 (0,0,-286)y0p0 (0,0,-285)y0p0 (0,0,-284)y0p0 (0,0,-283)y0p0 (0,0,-282)y0p0 (0,0,-281)y0p0 | settled=(0,0,-261)y0p0`
