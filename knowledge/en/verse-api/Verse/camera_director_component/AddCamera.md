# camera_director_component.AddCamera

> Summary: Add a camera to the director. The camera with the highest priority will be chosen to be the active camera. Fails if: * `Camera` is not added to an entity. * The entity `Camera` is attached to is not in the scene. * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself. Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Add a camera to the director. The camera with the highest priority will be chosen to be the active camera.
# Fails if:
# * `Camera` is not added to an entity.
# * The entity `Camera` is attached to is not in the scene.
# * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself.
# Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
AddCamera<native><public>(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A camera in the scene / a camera not attached to an entity / the director itself / two with different priorities` → `inScene=ok notAdded=fail self=fail twoCameras=ok`
