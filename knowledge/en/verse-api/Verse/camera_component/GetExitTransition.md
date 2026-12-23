# camera_component.GetExitTransition

> Summary: Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the outgoing `camera_component` will always take precedence over the `GetEnterTransition` of the incoming `camera_component`. Fails if this camera does not provide an exit transition, in which case the transition returned by `GetEnterTransition` of the incoming `camera_component` is used. The default implementation always fails, which is expected to be the most typical use case. Override this function to successfully return a `camera_transition` if you want to explicitly control how this camera transitions out to another.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the outgoing `camera_component` will always take precedence over the `GetEnterTransition` of the incoming `camera_component`.
# Fails if this camera does not provide an exit transition, in which case the transition returned by `GetEnterTransition` of the incoming `camera_component` is used.
# The default implementation always fails, which is expected to be the most typical use case. Override this function to successfully return a `camera_transition` if you want to explicitly control how this camera transitions out to another.
GetExitTransition<native_callable><public>(DestinationCamera:camera_component)<transacts><decides>:camera_transition = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior summary
- The default implementation always fails (verified (v44.00, in the editor): perspective→orthographic, orthographic→perspective, physical→perspective, director→perspective, and itself).

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default GetExitTransition of perspective / orthographic` → `persp->ortho=fail ortho->persp=fail`
- Partially verified (v44.00, in the editor): `GetExitTransition to physical, director and itself` → `phys->persp=fail director->persp=fail persp->self=fail`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getexittransition_example := class(perspective_camera_component):
    # このカメラから出るときは瞬時に切り替える
    GetExitTransition<override>(DestinationCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_pop{}, Duration := 0.0}
```
