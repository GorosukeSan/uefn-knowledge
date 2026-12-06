# physical_camera_component

> Summary: Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
physical_camera_component<native><public> := class<final_super>(camera_component):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Body` | `var Body<public>:camera_body = external {}` | Camera’s body settings. This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc |
| `Lens` | `var Lens<public>:camera_lens = external {}` | Lens of the camera |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Lens and Body when a physical_camera_component is added to an entity` → `lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0) sensorWidth=24.000000`
