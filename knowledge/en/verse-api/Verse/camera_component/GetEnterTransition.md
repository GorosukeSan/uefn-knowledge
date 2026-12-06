# camera_component.GetEnterTransition

> Summary: Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails. Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend. The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default GetEnterTransition of perspective / orthographic (including itself)` → `persp<-ortho=duration=0.200000 blend=linear ortho<-persp=duration=0.200000 blend=linear self=duration=0.200000 blend=linear`
