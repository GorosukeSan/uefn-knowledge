# physical_camera_component

> Summary: Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Body` | `var Body<public>:camera_body = external {}` | Camera’s body settings. This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc |
| `Lens` | `var Lens<public>:camera_lens = external {}` | Lens of the camera |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Lens and Body when a physical_camera_component is added to an entity` → `lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0) sensorWidth=24.000000`
- Partially verified (v44.00, in the editor): `set Lens and Body of physical_camera_component and read back (before adding to an entity)` → `beforeAdd lens=85.000000 body=36.000000`
- Partially verified (v44.00, in the editor): `set Lens of a physical camera in the scene and read back` → `inScene lens=85.000000/4.000000 body=24.000000 transitionFromPersp=linear/0.200000`
