# camera_component

> Summary: Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
camera_component<native><public> := class<final_super><abstract>(component):
    @editable
    # Camera modifiers allow the behavior of a camera to be modified with custom logic.
    # A camera modifier has an Evaluate function that takes in the current state of the camera (taking into account all previously executed modifiers) and returns the desired output camera state
    CameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    # Optionally override the near clipping plane distance, in centimeters. If not set then use the default settings.
    var NearClippingPlaneDistance<native><public>:?float = external {}

    # Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the outgoing `camera_component` will always take precedence over the `GetEnterTransition` of the incoming `camera_component`.
    # Fails if this camera does not provide an exit transition, in which case the transition returned by `GetEnterTransition` of the incoming `camera_component` is used.
    # The default implementation always fails, which is expected to be the most typical use case. Override this function to successfully return a `camera_transition` if you want to explicitly control how this camera transitions out to another.
    GetExitTransition<native_callable><public>(DestinationCamera:camera_component)<transacts><decides>:camera_transition = external {}

    # Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails.
    # Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend.
    # The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
    GetEnterTransition<native_callable><public>(SourceCamera:camera_component)<transacts><decides>:camera_transition = external {}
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

## Behavior summary
- The default of `NearClippingPlaneDistance:?float` is `false` (unset = use the default settings) for all 4 kinds (partially verified (v44.00, in the editor)).
- `NearClippingPlaneDistance` could read back `option{5.0}` / `option{-3.0}` / `false` as is. It does not reject negative values either (partially verified (v44.00, in the editor)).
- Passing both perspective and orthographic to one entity in one AddComponents attaches only one camera_component, and the later orthographic is not found with `GetComponent` (partially verified (v44.00, in the editor). Only one of the same type family per entity).
- v44.00 of `Evaluate` held by the `CameraModifiers` component returned the input with RenderLocation replaced by the camera entity's position (input Up=1 → entity position (0, 2000, -800)) (partially verified (v44.00, in the editor)).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default NearClippingPlaneDistance of the 4 camera kinds` → `persp=none ortho=none phys=none director=none`
- Partially verified (v44.00, in the editor): `set NearClippingPlaneDistance of perspective to 5 / -3 / false and read back` → `set5=5.000000 setMinus3=-3.000000 setFalse=none`
- Partially verified (v44.00, in the editor): `Stack Up+100 on CameraModifiers of perspective (the stack the component holds) and Evaluate (input Up=1)` → `empty=(0.000000,2000.000000,-800.000000) withShift=(0.000000,2000.000000,-800.000000) afterCancel=(0.000000,2000.000000,-800.000000)`
- Partially verified (v44.00, in the editor): `Number of camera_component attached to an entity, and casts to the 4 kinds` → `cameraComponentsOnEntity=1 isCam0=t directorIsCam=t perspIsDirector=f`
- Partially verified (v44.00, in the editor): `AddComponents both perspective and orthographic to one entity` → `sameEntityTwoKinds cameraComponents=1 getPersp=t getOrtho=f`
