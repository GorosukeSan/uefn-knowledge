# camera_component

> Summary: Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
camera_component<native><public> := class<final_super><abstract>(component):
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CameraModifiers` `@editable` | `CameraModifiers<native><public>:modifier_stack(camera_state) = external {}` | Camera modifiers allow the behavior of a camera to be modified with custom logic. A camera modifier has an Evaluate function that takes in the current state of |
| `NearClippingPlaneDistance` `@editable` | `var NearClippingPlaneDistance<native><public>:?float = external {}` | Optionally override the near clipping plane distance, in centimeters. If not set then use the default settings. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetExitTransition](GetExitTransition.md) | Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the out |
| [GetEnterTransition](GetEnterTransition.md) | Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCam |

## Notes
- Experimental (`@experimental`) feature.
