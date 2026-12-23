# camera_lens

> Summary: Camera lens settings
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera lens settings
camera_lens<native><public> := class<computes>:
    # Focal length of the lens in millimeters.
    FocalLengthMillimeters<native><public>:float = external {}

    # Aperture of the lens in FStop.
    FStop<native><public>:float = external {}

    # Squeeze factor for anamorphic lenses.
    SqueezeFactor<native><public>:float = external {}

    # Number of blades of diaphragm.
    BladeCount<native><public>:int = external {}

    # Focus distance in centimeters. If not set, then depth of field will be disabled
    FocusDistance<native><public>:?float = external {}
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

## Behavior summary
- Defaults: focal length 12 mm, F-number 2.8, squeeze 1, blades 0, FocusDistance unset (partially verified (v44.00, in the editor)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of camera_lens{}` → `focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0`
- Partially verified (v44.00, in the editor): `Specify all fields of camera_lens and read, default of FocusDistance` → `focal=35.000000 fstop=1.200000 squeeze=2.000000 blades=7 focus=250.000000 defaultFocus=none`
- Partially verified (v44.00, in the editor): `Put a negative focal length, F-number 0 and -1 blades in camera_lens and read, Clone` → `negativeFocal=-10.000000 fstop0=0.000000 bladesMinus1=-1 clone=-10.000000/-1`
