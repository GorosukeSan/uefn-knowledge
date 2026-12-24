# camera_projection_mode

> Summary: Whether a camera draws with perspective or without it.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it in your own [camera_modifier](../camera_modifier/README.md) to read or change `ProjectionMode` of the [camera_state](../camera_state/README.md). You do not need it to place a camera: choosing `perspective_camera_component` or `orthographic_camera_component` decides it.

| Value | Picture | What sets the visible area |
| --- | --- | --- |
| `Perspective` | Farther things look smaller | `FieldOfView` of `perspective_camera_component` |
| `Orthographic` | The same size at any distance | `OrthographicProjectionWidth` of `orthographic_camera_component` |

## How to use it
```verse
# Use the visible width only for a camera without perspective
if (State.ProjectionMode = camera_projection_mode.Orthographic):
    VisibleWidth := State.OrthographicProjectionWidth
```

## Behavior and notes
- A `camera_state` created without `ProjectionMode` gets `Perspective` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Describes the projection mode of a camera: Perspective, or Orthographic.
camera_projection_mode<native><public> := enum<open>:
    # Perspective projection, where objects further from the camera appear smaller. Field of view is controlled by `perspective_camera_component.FieldOfView`.
    Perspective
    # Orthographic projection, where objects appear the same size regardless of their distance from the camera. Visible width is controlled by `orthographic_camera_component.OrthographicProjectionWidth`.
    Orthographic
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Related
- [camera_state](../camera_state/README.md)
- [orthographic_camera_component](../orthographic_camera_component/README.md)
