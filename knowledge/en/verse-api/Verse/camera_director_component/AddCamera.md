# camera_director_component.AddCamera

> Summary: Add a camera to the director. The camera with the highest priority will be chosen to be the active camera. Fails if: * `Camera` is not added to an entity. * The entity `Camera` is attached to is not in the scene. * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself. Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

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

## Behavior summary
- Succeeds for a camera in the scene; fails for a camera not attached to an entity and for the director itself (v44.00).
- The priority is `rational`: it succeeded with any of 0, -5, 1/2 and 1000000 (v44.00). Passing an int treats it as rational.
- Putting director D2 into D succeeds, then putting D into D2 (which would be recursive) fails, and putting a camera into D2 succeeds (v44.00, matches the digest's failure conditions).
- Putting a perspective into the player's director with priority 100 succeeds, and `fort_character.GetViewLocation()` changed 0.5 seconds later (v44.00). Scene Graph cameras are also reflected in the view position visible from Verse.

## Behavior in the editor
- v44.00: `A camera in the scene / a camera not attached to an entity / the director itself / two with different priorities` → `inScene=ok notAdded=fail self=fail twoCameras=ok`
- v44.00: `AddCamera with priority 0 / -5 / 1/2 / 1000000` → `priority0=ok negative=ok half=ok big=ok`
- v44.00: `AddCamera the same camera twice (different priorities) → Cancel both (one of them twice) → again` → `sameCameraTwice=ok reAddAfterCancel=ok`
- v44.00: `Put a director into another director → put them in the reverse direction (recursion) → put a camera into the inner director` → `nestDirector=ok reverseNest=fail cameraIntoInner=ok`
- v44.00: `AddCamera after RemoveFromParent of the camera's entity` → `afterRemoveFromScene=fail`
- v44.00: `Number of player directors (descendants of player), and change of GetViewLocation when a perspective is AddCamera-ed for 0.5 seconds` → `playerDirectors=1 add=ok viewMoved=t onPlayer=t`

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AddWithPriority(Director:camera_director_component, Camera:camera_component)<transacts>:?cancelable =
    # The higher priority camera becomes active. Fails for cameras not attached to an entity, for example
    if (Handle := Director.AddCamera[Camera, 1]):
        option{Handle}
    else:
        false
```
