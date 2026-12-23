# fort_acceleration_deceleration_camera_value_interpolation_settings

> Summary: A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that first accelerates up to a maximum speed, and then decelerates before reaching the target value.
fort_acceleration_deceleration_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The acceleration rate at the start of interpolation.
    Acceleration<native><public>:float = external {}

    # The deceleration rate at the end of interpolation.
    Deceleration<native><public>:float = external {}

    # The maximum speed reachable during interpolation.
    MaxSpeed<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Acceleration` | `Acceleration<native><public>:float = external {}` | The acceleration rate at the start of interpolation. |
| `Deceleration` | `Deceleration<native><public>:float = external {}` | The deceleration rate at the end of interpolation. |
| `MaxSpeed` | `MaxSpeed<native><public>:float = external {}` | The maximum speed reachable during interpolation. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make accel/decel with values, pass it to BoomLengthInterpolationSettings of the boom arm and read it` → `set=accel(a=100.000000,d=50.000000,max=400.000000) viaBoom=accel(a=100.000000,d=50.000000,max=400.000000) isBase=t`
- Partially verified (v44.00, in the editor): `acceleration_deceleration (500 / 500 / 400) with the same motion` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 (500,0,-300)y0p0 | settled=(500,0,-300)y0p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: acceleration_deceleration (500 / 500 / 400)` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-299)y0p0 (0,0,-292)y0p0 (0,0,-285)y0p0 (0,0,-263)y0p0 (0,0,-249)y0p0 (0,0,-215)y0p0 (0,0,-195)y0p0 (0,0,-146)y0p0 (0,0,-120)y0p0 (0,0,-66)y0p0 (0,0,-40)y0p0 (0,0,13)y0p0 (0,0,40)y0p0 (0,0,90)y0p0 (0,0,131)y0p0 (0,0,148)y0p0 (0,0,148)y0p0 (0,0,185)y0p0 (0,0,185)y0p0 | settled=(0,0,200)y0p0`
