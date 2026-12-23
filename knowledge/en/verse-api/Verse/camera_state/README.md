# camera_state

> Summary: Represents the entire state of a camera. It is used by the camera modifier API to allow modification of the output state of a camera.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `RenderLocation` | `RenderLocation<native><public>:(/Verse.org/SpatialMath:)vector3` | Render location of the camera. This render location can be modified by camera directions (like camera shakes), without modifying the physical location of any ca |
| `RenderRotation` | `RenderRotation<native><public>:(/Verse.org/SpatialMath:)rotation` | Render rotation of the camera. This render rotation can be modified by camera directions (like camera shakes), without modifying the physical location of any ca |
| `OrthographicProjectionWidth` | `OrthographicProjectionWidth<native><public>:float = external {}` | Determines how wide the camera projects in orthographic mode, in centimeters - Used only if projection mode is orthographic. |
| `Body` | `Body<native><public>:camera_body = external {}` | Physical camera body settings. |
| `Lens` | `Lens<native><public>:camera_lens = external {}` | Physical camera lens settings. |
| `ProjectionMode` | `ProjectionMode<native><public>:camera_projection_mode = external {}` | Projection mode - perspective or orthographic. |
| `PhysicalCameraWeight` | `PhysicalCameraWeight<native><public>:float = external {}` | How much to apply physical camera settings, from `0.0` (not applied) to `1.0` (fully applied). Values outside this range are clamped. |
| `NearClippingPlaneDistance` | `NearClippingPlaneDistance<native><public>:?float = external {}` | Near clipping plane distance override, in centimeters. If not set then use the default settings. |

## Behavior summary
- Putting 2.0 / -1.0 in `PhysicalCameraWeight` reads back 2.0 / -1.0 as is (the stored value is not clamped. The digest's "out of range is clamped" is thought to be about use. Unverified) (partially verified (v44.00, in the editor)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of a camera_state with only RenderLocation and RenderRotation specified` → `loc=(L=1.000000,U=2.000000,F=3.000000) proj=Perspective orthoWidth=1000.000000 physWeight=0.000000 near=none lens=(focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0)`
- Partially verified (v44.00, in the editor): `Put out-of-range values (2.0 / -1.0) in PhysicalCameraWeight of camera_state and read (the digest says clamped to 0 to 1)` → `weight2.0=2.000000 weightMinus1=-1.000000`
- Partially verified (v44.00, in the editor): `CloneCameraState of a camera_state with Lens, Body and Near specified, and the sensor width of the default Body` → `lens=50.000000 iso=400.000000 near=2.000000 bodyDefaultSensor=24.000000`
