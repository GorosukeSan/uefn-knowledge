# camera_projection_mode

> Summary: Describes the projection mode of a camera: Perspective, or Orthographic.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Behavior summary
- `<native><public>`.

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ProjectionMode of camera_state (when specified / default)` → `set=Orthographic default=Perspective`
- Partially verified (v44.00, in the editor): `ProjectionMode and width when an Orthographic camera_state is passed through a base modifier` → `ortho=Orthographic width=300.000000 equalPersp=f`
