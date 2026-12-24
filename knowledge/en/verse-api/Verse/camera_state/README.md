# camera_state

> Summary: Everything about how a camera sees at one moment, from position and rotation to the lens.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
You meet it when writing your own [camera_modifier](../camera_modifier/README.md). `Evaluate` receives the current state and returns a changed one. If you only want to move a camera, you do not need it. Move the entity or add a provided part.

## How to use it
Its fields cannot be changed afterwards, so make a new one by copying with `CloneCameraState`. The fields you write first take the place of the copied ones.

```verse
# Makes a state that does not draw anything closer than 10 cm
MakeNearState<constructor>(Source:camera_state)<computes> := camera_state:
    NearClippingPlaneDistance := option{10.0}
    CloneCameraState<constructor>(Source)

# Returned inside Evaluate
MakeNearState(InValue)
```

See [camera_modifier](../camera_modifier/README.md) for a complete part.

## Behavior and notes
- `RenderLocation` and `RenderRotation` are used for drawing. Changing them does not move the camera's entity, so a screen shake does not affect code that uses the entity's position.
- `PhysicalCameraWeight` is how much of `Body` and `Lens` to apply. At `0.0`, changing the lens does nothing. Values outside 0 to 1 are clamped when used, but reading returns what you put in (`2.0` stayed `2.0` in v44.00).
- A state made with only a location and rotation is perspective, with a projection width of 1000 cm and a `PhysicalCameraWeight` of `0.0` (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the entire state of a camera. It is used by the camera modifier API to allow modification of the output state of a camera.
camera_state<native><public> := class<final><computes>:
    # Render location of the camera. This render location can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3

    # Render rotation of the camera. This render rotation can be modified by camera directions (like camera shakes), without modifying the physical location of any camera entity.
    RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation

    # Determines how wide the camera projects in orthographic mode, in centimeters - Used only if projection mode is orthographic.
    OrthographicProjectionWidth<native><public>:float = external {}

    # Physical camera body settings.
    Body<native><public>:camera_body = external {}

    # Physical camera lens settings.
    Lens<native><public>:camera_lens = external {}

    # Projection mode - perspective or orthographic.
    ProjectionMode<native><public>:camera_projection_mode = external {}

    # How much to apply physical camera settings, from `0.0` (not applied) to `1.0` (fully applied). Values outside this range are clamped.
    PhysicalCameraWeight<native><public>:float = external {}

    # Near clipping plane distance override, in centimeters. If not set then use the default settings.
    NearClippingPlaneDistance<native><public>:?float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `RenderLocation` | `vector3` | Where the view is drawn from. Required. |
| `RenderRotation` | `rotation` | The direction of the view. Required. |
| `ProjectionMode` | `camera_projection_mode` | With perspective (`Perspective`) or without (`Orthographic`). |
| `OrthographicProjectionWidth` | `float` | The length that fits the width of the screen without perspective (cm). |
| `Body` | `camera_body` | Sensor and shutter settings. |
| `Lens` | `camera_lens` | Lens settings. |
| `PhysicalCameraWeight` | `float` | How much of `Body` and `Lens` to apply (0 to 1). |
| `NearClippingPlaneDistance` | `?float` | Nothing closer than this is drawn (cm). `false` uses the standard setting. |

## Related
- [camera_modifier](../camera_modifier/README.md)
- [camera_lens](../camera_lens/README.md)
- [camera_body](../camera_body/README.md)
