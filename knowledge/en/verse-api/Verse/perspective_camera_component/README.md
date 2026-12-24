# perspective_camera_component

> Summary: An ordinary camera, where distant objects look smaller. `FieldOfView` sets how wide it sees.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Most cameras, such as fixed views, over-the-shoulder views and reveals, use this one. To remove perspective use [orthographic_camera_component](../orthographic_camera_component/README.md), and to work in focal lengths use [physical_camera_component](../physical_camera_component/README.md).

## How to use it
`FieldOfView` is the horizontal angle, in radians rather than degrees. If you think in degrees, convert with `Deg * PiFloat / 180.0`. This component narrows the angle over time for a slow zoom.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# Put it on the same entity as perspective_camera_component
slow_zoom_component<public> := class<final_super>(component):
    @editable
    WideDegrees<public>:float = 80.0

    @editable
    NarrowDegrees<public>:float = 40.0

    @editable
    ZoomSeconds<public>:float = 3.0

    # Called by whatever shows the camera
    Zoom<public>()<suspends>:void =
        if (Camera := Entity.GetComponent[perspective_camera_component]):
            var Elapsed:float = 0.0
            loop:
                Rate := if (R := Elapsed / ZoomSeconds, R < 1.0) then R else 1.0
                Degrees := WideDegrees + (NarrowDegrees - WideDegrees) * Rate
                set Camera.FieldOfView = Degrees * PiFloat / 180.0
                if (Rate >= 1.0):
                    break
                StartTime := GetSimulationElapsedTime()
                Sleep(0.0)
                set Elapsed += GetSimulationElapsedTime() - StartTime
```

See [camera_director_component](../camera_director_component/README.md) for putting the camera on screen.

## Behavior and notes
- The value right after adding the component is about 1.57 (π/2), which is 90 degrees (v44.00).
- The range is not checked. In v44.00 it accepted `90.0`, which looks like degrees, as well as `0.0` and negative values. If the view looks wrong, suspect the unit first.
- The value is the angle on a 16:9 screen. Wider screens keep the vertical range and show more at the sides, so do not judge only on a 16:9 screen when something should stay out of view.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple perspective camera.
perspective_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display’s real aspect ratio.
    # If for example the screen is an ultrawide (21:9, or 32:9 being common ultrawide aspect ratios), then in practice the actual horizontal field of view will be wider.
    # This is known as the Hor+ view scaling method and is generally accepted to be the best solution for ultrawide displays.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `FieldOfView` `@editable` | `float` | Horizontal field of view (radians, on a 16:9 screen). |

## Related
- [camera_component](../camera_component/README.md)
- [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [learn: field of view and zoom](https://learn.gorosuke.net/en/component-docs/camera/perspective-camera-component/)
