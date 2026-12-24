# camera_body

> Summary: The settings of a real camera's body: sensor size, ISO and shutter speed.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set it as `Body` of a [physical_camera_component](../physical_camera_component/README.md). The lens settings are in [camera_lens](../camera_lens/README.md). If you only want a different field of view, changing the focal length of the lens is simpler than changing `Body`.

## How to use it
This example raises the ISO and keeps the shutter open longer for a brighter picture in a dark place.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Copy the current settings and change only the ISO and shutter
MakeLowLightBody<constructor>(Source:camera_body)<computes> := camera_body:
    ISO := 1600.0
    ShutterSpeed := 1.0 / 30.0
    CloneCameraBody<constructor>(Source)

# Put this on the same entity as physical_camera_component
low_light_body_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[physical_camera_component]):
            set Camera.Body = MakeLowLightBody(Camera.Body)
```

The fields cannot be changed later, so make a new `camera_body` and replace the whole value. With `CloneCameraBody`, the fields you leave out keep the source values.

## Behavior and notes
- `ISO` and `ShutterSpeed` affect brightness only while `PhysicalCameraWeight` of the [camera_state](../camera_state/README.md) is above `0.5`.
- The defaults are a 24 × 13.5 mm sensor, no offset, ISO 100 and a shutter of about 0.0167 seconds (1/60) (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `SensorWidthMillimeters` | `float` | Width of the sensor (mm). A larger one shows a wider view. |
| `SensorHeightMillimeters` | `float` | Height of the sensor (mm). |
| `SensorHorizontalOffsetMillimeters` | `float` | Horizontal shift of the sensor (mm). |
| `SensorVerticalOffsetMillimeters` | `float` | Vertical shift of the sensor (mm). |
| `ISO` | `float` | Sensitivity to light. |
| `ShutterSpeed` | `float` | How long the shutter stays open (seconds). 1/500 is `0.002`. |

## Related
- [physical_camera_component](../physical_camera_component/README.md)
- [camera_lens](../camera_lens/README.md)
