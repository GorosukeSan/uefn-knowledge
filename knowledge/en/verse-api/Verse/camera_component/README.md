# camera_component

> Summary: The base of every Scene Graph camera. It shows the scene from where its entity stands, and also decides how to blend with other cameras.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it when you want a view other than the standard Fortnite one, such as a fixed viewpoint or a reveal shot. The class is `abstract`, so what you put on an entity is one of these.

| View | component |
| --- | --- |
| An ordinary camera, where distant objects look smaller | [perspective_camera_component](../perspective_camera_component/README.md) |
| No perspective (top-down, side scroller) | [orthographic_camera_component](../orthographic_camera_component/README.md) |
| Set the view by focal length and sensor size | [physical_camera_component](../physical_camera_component/README.md) |

If you only need to switch to a fixed point or first person, a camera device ([gameplay_camera_device](../../Fortnite/gameplay_camera_device/README.md)) may be enough.

## How to use it
A camera is not shown just because it is in the level. Pass it to the player's [camera_director_component](../camera_director_component/README.md) with `AddCamera[]` to show it on that player's screen.

To change how it blends, derive from a camera and override `GetEnterTransition` and `GetExitTransition`. This camera eases in over one second and cuts instantly when leaving for another camera.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# For a reveal shot. Put it on the entity instead of perspective_camera_component
reveal_camera_component<public> := class(perspective_camera_component):
    @editable
    EnterSeconds<public>:float = 1.0

    # Coming into this camera from another one
    GetEnterTransition<override>(SourceCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := EnterSeconds}

    # Leaving this camera for another one
    GetExitTransition<override>(DestinationCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_pop{}, Duration := 0.0}
```

You do not call these functions yourself. The camera system calls them when the camera changes, in this order.

1. If `GetExitTransition` of the outgoing camera succeeds, that transition is used.
2. If it fails, `GetEnterTransition` of the incoming camera is used.
3. If that fails too, the view switches without a blend.

Without overrides, the exit side always fails and the enter side returns a 0.2-second `camera_mode_blend_linear`, so the incoming camera normally decides. An exit override wins over the destination's setting, so use it only when leaving this camera must always look a certain way. You can also look at the camera passed in and choose a transition per camera.

### Processing the view afterwards
Following, shaking and avoiding walls are built by stacking parts on `CameraModifiers`. See [camera_modifier](../camera_modifier/README.md) for choosing them.

## Behavior and notes
- One entity holds one camera. In v44.00, passing a perspective and an orthographic camera together to `AddComponents` attached only the perspective one. Use separate entities to switch between projections.
- `NearClippingPlaneDistance` is the distance in centimeters below which nothing is drawn. `false` means the standard setting, and every camera started with `false` in v44.00. Negative values are accepted as they are, so check that a computed value is above 0.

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
| Field | Type | Description |
| --- | --- | --- |
| `CameraModifiers` `@editable` | `modifier_stack(camera_state)` | Parts that process this camera's view in order. |
| `NearClippingPlaneDistance` `@editable` | `?float` | Nothing closer than this is drawn (cm). `false` uses the standard setting. |

## Functions
| Function | Description |
| --- | --- |
| `GetEnterTransition` | Returns the transition used when entering from another camera. Meant to be overridden. |
| `GetExitTransition` | Returns the transition used when leaving for another camera. Meant to be overridden. |

## Related
- [camera_transition](../camera_transition/README.md)
- [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [Choosing cameras for publishing](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
