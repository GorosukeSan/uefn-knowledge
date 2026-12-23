# orthographic_camera_component

> Summary: Simple orthographic camera.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple orthographic camera.
orthographic_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Determines how wide the camera projects in orthographic mode, in centimeters
    var OrthographicProjectionWidth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OrthographicProjectionWidth` `@editable` | `var OrthographicProjectionWidth<native><public>:float = external {}` | Determines how wide the camera projects in orthographic mode, in centimeters |

## Behavior summary
- Setting 0 / -500 / 4000 reads back as is (v44.00).

## Behavior in the editor
- v44.00: `Default values when an orthographic_camera_component is added to an entity` → `width=1000.000000 near=none`
- v44.00: `set OrthographicProjectionWidth of orthographic to 0 / -500 / 4000 and read back` → `w0=0.000000 wMinus500=-500.000000 w4000=4000.000000`
