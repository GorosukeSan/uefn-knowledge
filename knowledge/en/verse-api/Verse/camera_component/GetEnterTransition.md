# camera_component.GetEnterTransition

> Summary: Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails. Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend. The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails.
# Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend.
# The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
GetEnterTransition<native_callable><public>(SourceCamera:camera_component)<transacts><decides>:camera_transition = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior summary
- The default implementation does not fail and returns `camera_transition{Blend := camera_mode_blend_linear, Duration := 0.2}` (v44.00, the same for any combination of perspective / orthographic / physical / director).
- Even on a camera not in the scene (only attached to an entity), `SourceCamera` returned linear / 0.2 in either direction (v44.00).

## Behavior in the editor
- v44.00: `Default GetEnterTransition of perspective / orthographic (including itself)` → `persp<-ortho=duration=0.200000 blend=linear ortho<-persp=duration=0.200000 blend=linear self=duration=0.200000 blend=linear`
- v44.00: `GetEnterTransition for combinations including physical and director` → `persp<-phys=linear/0.200000 phys<-persp=linear/0.200000 director<-persp=linear/0.200000 persp<-director=linear/0.200000`
- v44.00: `GetEnterTransition with a camera not put in the scene (either direction)` → `fromLoose=linear/0.200000 looseFrom=linear/0.200000`
- v44.00: `GetEnterTransition twice in a row with a camera whose settings were changed` → `afterNearSet=linear/0.200000 twice=0.200000/0.200000`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

getentertransition_example := class(perspective_camera_component):
    # Make the transition on switching a smooth 1-second blend
    GetEnterTransition<override>(SourceCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := 1.0}
```
