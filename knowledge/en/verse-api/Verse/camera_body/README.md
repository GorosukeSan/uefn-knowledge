# camera_body

> Summary: Camera body settings, e.g. sensor/film settings, shutter speed, etc.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera body settings, e.g. sensor/film settings, shutter speed, etc.
camera_body<native><public> := class<computes>:
    # Width of camera sensor in millimeters.
    SensorWidthMillimeters<native><public>:float = external {}

    # Height of camera sensor in millimeters.
    SensorHeightMillimeters<native><public>:float = external {}

    # Horizontal offset of camera sensor.
    SensorHorizontalOffsetMillimeters<native><public>:float = external {}

    # Vertical offset of camera sensor.
    SensorVerticalOffsetMillimeters<native><public>:float = external {}

    # The camera sensor sensitivity to light (ISO value, unitless). Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`.
    ISO<native><public>:float = external {}

    # Camera shutter speed, as the time in seconds the shutter stays open for each frame. Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`.
    ShutterSpeed<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SensorWidthMillimeters` | `SensorWidthMillimeters<native><public>:float = external {}` | Width of camera sensor in millimeters. |
| `SensorHeightMillimeters` | `SensorHeightMillimeters<native><public>:float = external {}` | Height of camera sensor in millimeters. |
| `SensorHorizontalOffsetMillimeters` | `SensorHorizontalOffsetMillimeters<native><public>:float = external {}` | Horizontal offset of camera sensor. |
| `SensorVerticalOffsetMillimeters` | `SensorVerticalOffsetMillimeters<native><public>:float = external {}` | Vertical offset of camera sensor. |
| `ISO` | `ISO<native><public>:float = external {}` | The camera sensor sensitivity to light (ISO value, unitless). Only affects exposure while the camera state's `PhysicalCameraWeight` is above `0.5`. |
| `ShutterSpeed` | `ShutterSpeed<native><public>:float = external {}` | Camera shutter speed, as the time in seconds the shutter stays open for each frame. Only affects exposure while the camera state's `PhysicalCameraWeight` is abo |

## Behavior summary
- Defaults: sensor 24 × 13.5 mm, offset (0, 0), ISO 100, shutter 0.016667 seconds (1/60) (partially verified (v44.00, in the editor)).
- A copy made with all fields specified and `CloneCameraBody` has the same values (36 × 24, ISO 800, 1/500 seconds) (partially verified (v44.00, in the editor)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of camera_body{}` → `sensor=24.000000x13.500000 offset=(0.000000,0.000000) iso=100.000000 shutter=0.016667`
- Partially verified (v44.00, in the editor): `Specify all fields of camera_body and read, CloneCameraBody` → `set=(36.000000x24.000000 off=1.500000,-2.000000 iso=800.000000 shutter=0.002000) clone=(36.000000x24.000000 iso=800.000000 shutter=0.002000)`
