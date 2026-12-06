# orthographic_camera_component

> Summary: Simple orthographic camera.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple orthographic camera.
orthographic_camera_component<native><public> := class<final_super>(camera_component):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `OrthographicProjectionWidth` `@editable` | `var OrthographicProjectionWidth<native><public>:float = external {}` | Determines how wide the camera projects in orthographic mode, in centimeters |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values when an orthographic_camera_component is added to an entity` → `width=1000.000000 near=none`
