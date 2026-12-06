# camera_lens

> Summary: Camera lens settings
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera lens settings
camera_lens<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `FocalLengthMillimeters` | `FocalLengthMillimeters<native><public>:float = external {}` | Focal length of the lens in millimeters. |
| `FStop` | `FStop<native><public>:float = external {}` | Aperture of the lens in FStop. |
| `SqueezeFactor` | `SqueezeFactor<native><public>:float = external {}` | Squeeze factor for anamorphic lenses. |
| `BladeCount` | `BladeCount<native><public>:int = external {}` | Number of blades of diaphragm. |
| `FocusDistance` | `FocusDistance<native><public>:?float = external {}` | Focus distance in centimeters. If not set, then depth of field will be disabled |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of camera_lens{}` → `focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0`
