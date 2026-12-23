# fort_infinite_impulse_response_camera_value_interpolation_settings

> Summary: Infinite impulse response filter interpolator.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Infinite impulse response filter interpolator.
fort_infinite_impulse_response_camera_value_interpolation_settings<public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Casts between IIR and double IIR, and between pop and accel` → `iirIsDouble=f doubleIsIir=f popIsAccel=f`
- Partially verified (v44.00, in the editor): `IIR (default) with the same motion` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: IIR (default)` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-268)y0p0 (0,0,-209)y0p0 (0,0,-183)y0p0 (0,0,-158)y0p0 (0,0,-113)y0p0 (0,0,-93)y0p0 (0,0,-56)y0p0 (0,0,-39)y0p0 (0,0,-10)y0p0 (0,0,17)y0p0 (0,0,29)y0p0 (0,0,40)y0p0 (0,0,60)y0p0 (0,0,69)y0p0 (0,0,85)y0p0 (0,0,100)y0p0 (0,0,106)y0p0 (0,0,112)y0p0 (0,0,123)y0p0 | settled=(0,0,191)y0p0`
