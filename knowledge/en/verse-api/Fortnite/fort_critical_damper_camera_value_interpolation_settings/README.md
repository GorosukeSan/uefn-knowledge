# fort_critical_damper_camera_value_interpolation_settings

> Summary: A value interpolator that uses a spring-mass system to converge towards the target value.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that uses a spring-mass system to converge towards the target value.
fort_critical_damper_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The damping factor of the spring-mass system.
    DampingFactor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DampingFactor` | `DampingFactor<native><public>:float = external {}` | The damping factor of the spring-mass system. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Pass to a critical damper with a negative DampingFactor and to Push / Pull of collision push, and read` → `negative=damper(-2.000000) push=damper(-2.000000) pull=pop`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300): BoomLengthInterpolationSettings = critical damper 3` → `start=(300,0,0)y90p0 move: (300,0,0)y90p0 (309,0,0)y90p0 (362,0,0)y90p0 (362,0,0)y90p0 (433,0,0)y90p0 (504,0,0)y90p0 (569,0,0)y90p0 (598,0,0)y90p0 (646,0,0)y90p0 (667,0,0)y90p0 (700,0,0)y90p0 (714,0,0)y90p0 | settled=(800,0,0)y90p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: critical damper 3` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-291)y0p0 (0,0,-239)y0p0 (0,0,-204)y0p0 (0,0,-131)y0p0 (0,0,-96)y0p0 (0,0,-31)y0p0 (0,0,-31)y0p0 (0,0,46)y0p0 (0,0,46)y0p0 (0,0,101)y0p0 (0,0,115)y0p0 (0,0,137)y0p0 (0,0,146)y0p0 (0,0,161)y0p0 (0,0,161)y0p0 (0,0,176)y0p0 (0,0,180)y0p0 (0,0,186)y0p0 (0,0,186)y0p0 | settled=(0,0,200)y0p0`
- Partially verified (v44.00, in the editor): `Jump the target of attach + boom arm (Forward -300) 500 forward and read 20 times every 0.1 seconds: critical damper 10` → `start=(0,0,-300)y0p0 move: (0,0,-300)y0p0 (0,0,-228)y0p0 (0,0,-108)y0p0 (0,0,73)y0p0 (0,0,123)y0p0 (0,0,173)y0p0 (0,0,185)y0p0 (0,0,191)y0p0 (0,0,197)y0p0 (0,0,199)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 (0,0,200)y0p0 | settled=(0,0,200)y0p0`
