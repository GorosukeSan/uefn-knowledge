# physical_camera_component

> Summary: A camera whose view is set like a real one, by sensor size and lens focal length.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it to work in the terms of photography, such as "the look of a 35 mm lens", or to blur the foreground. If a field of view is all you need, [perspective_camera_component](../perspective_camera_component/README.md) is simpler.

## How to use it
You replace `Lens` and `Body` as a whole rather than setting one value inside. To change only some values, copy the rest with `CloneCameraLens`.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Copies a lens and changes only the focal length and focus
MakePortraitLens<constructor>(Source:camera_lens, FocusCentimeters:float)<computes> := camera_lens:
    FocalLengthMillimeters := 85.0
    FocusDistance := option{FocusCentimeters}
    CloneCameraLens<constructor>(Source)

# Put it on the same entity as physical_camera_component
portrait_lens_component<public> := class<final_super>(component):
    @editable
    FocusCentimeters<public>:float = 300.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[physical_camera_component]):
            set Camera.Lens = MakePortraitLens(Camera.Lens, FocusCentimeters)
```

A longer focal length gives a narrower, more magnified view. At the same focal length, a wider sensor sees more.

## Behavior and notes
- Right after adding it, the focal length is 12 mm, the F-stop 2.8 and the sensor width 24 mm (v44.00). That is a very wide view, so choose a lens first.
- The focus distance starts unset, and nothing is blurred until you set it ([camera_lens](../camera_lens/README.md)).
- `Lens` and `Body` are not `@editable`, so set them from code.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
physical_camera_component<native><public> := class<final_super>(camera_component):
    # Camera’s body settings.
    #  This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc
    var Body<public>:camera_body = external {}

    # Lens of the camera
    var Lens<public>:camera_lens = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Body` | `camera_body` | Sensor size, ISO and shutter time. |
| `Lens` | `camera_lens` | Focal length, F-stop and focus distance. |

## Related
- [camera_body](../camera_body/README.md)
- [camera_lens](../camera_lens/README.md)
- [camera_component](../camera_component/README.md)
- [learn: physical camera](https://learn.gorosuke.net/en/component-docs/camera/physical-camera-component/)
