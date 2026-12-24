# camera_lens

> Summary: The lens of a physical camera. It decides how wide the view is and how it blurs.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Set it as `Lens` of [physical_camera_component](../physical_camera_component/README.md), or return it as `Lens` of a [camera_state](../camera_state/README.md) from your own part. `perspective_camera_component` uses `FieldOfView` instead.

## How to use it
Write only what you need and the rest use their initial values. Set `FocusDistance` to the distance that should be sharp, and what is in front of and behind it blurs.

```verse
# Frame a person closely and focus 3 m away
set Camera.Lens = camera_lens:
    FocalLengthMillimeters := 85.0
    FStop := 1.8
    FocusDistance := option{300.0}
```

[physical_camera_component](../physical_camera_component/README.md) has an example that changes only part of the current lens.

## Behavior and notes
- Blur needs `FocusDistance`. While it is unset, a small F-stop does not blur anything.
- The initial values are a 12 mm focal length, F2.8, a squeeze of 1.0, 0 blades and no focus distance (v44.00).
- A negative focal length or an F-stop of 0 is accepted without an error (v44.00).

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
| Field | Type | Description |
| --- | --- | --- |
| `FocalLengthMillimeters` | `float` | Focal length (mm). Longer is narrower and more magnified. |
| `FStop` | `float` | Aperture (F-stop). |
| `SqueezeFactor` | `float` | Squeeze factor of an anamorphic lens. |
| `BladeCount` | `int` | Number of diaphragm blades. |
| `FocusDistance` | `?float` | Distance in focus (cm). `false` turns blur off. |

## Related
- [camera_body](../camera_body/README.md)
