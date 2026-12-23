# Scene Graph cameras (camera_director / perspective_camera / modifiers)

> Summary: Key points for switching and following viewpoints with Scene Graph camera components. v44.00 made the camera set and modifiers official (publishable), but the dampen modifiers and Far clipping disappeared, and the player's facing and interaction distance still follow the Fortnite camera. Also covers keeping the return value of `AddCamera`, the `CameraModifiers` pitfall on directors, and FOV (radians).
> Applies to: UEFN v44.00 | Confidence: a combination of Official docs (digest declarations and release notes), Partially verified (sections 5 and 6 are observations in a live session in v43.00) and Build-verified (the sample in section 1). Each item carries its own mark

## Problem / Background
- In v44.00, `@experimental` was removed from `camera_component` / `perspective_camera_component` / `orthographic_camera_component` / `physical_camera_component` / `camera_director_component` / `camera_modifier(_stack)` / the blend types, and from the `fort_*_camera_modifier` types in `/Fortnite.com/SceneGraphCameras` (digest (v44.00)). The v44.00 release notes announce them as official and that islands can be published. Whether a real publish validation passes is unverified.
- However, `fort_field_of_view_camera_modifier` (added in v44.00) is still `@experimental`, and using it blocks publishing (digest (v44.00), release notes (v44.00)).
- `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` were removed (Build-verified (v44.00): Unknown identifier). As of v44.00 the digest has no replacement for the same role (the release notes say they may come back someday).
- Even while showing a Scene Graph camera, **the player's facing and interaction distance still follow the Fortnite camera** (a known limitation in the release notes (v44.00)).

## Solution

### 1. Add a camera with the camera_director's AddCamera, and keep the returned cancelable per player
- The official API is `camera_director_component.AddCamera(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable` (digest (v44.00)). The camera with the highest priority is active. It fails if the camera is not attached to an entity, the entity is not in the scene, or the director would (indirectly) contain itself, so call it with `[]`.
- Keep the returned `cancelable` in a `[player]cancelable` (or `[entity]cancelable`) and call `Cancel()` on switching or leaving. For a camera entity created at runtime, also call `RemoveFromParent`.
- Getting the director: the player's `camera_director_component` is among the descendants of the agent (a player is also an entity), not of the character entity. Use the first result of `Agent.FindDescendantComponents(camera_director_component)`. As of v44.00 there is no official `GetCameraDirector` API, so write an extension function yourself like the one below.
- The camera itself is a `camera_component` subclass on a child entity (you can swap perspective / orthographic / physical).
- `camera_director_component` is also a `camera_component`, so directors can be nested.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Own helper (not an official API)
(Agent:agent).GetCameraDirector()<decides><transacts>:camera_director_component =
    first:
        Director : Agent.FindDescendantComponents(camera_director_component)

camera_switcher := class:
    var Handles:[player]cancelable = map{}

    PushCamera(Player:player, Camera:camera_component, Priority:int):void =
        PopCamera(Player)
        if:
            Director := Player.GetCameraDirector[]
            Handle := Director.AddCamera[Camera, Priority]   # an int can be passed as a rational
            set Handles[Player] = Handle

    PopCamera(Player:player):void =
        if (Handle := Handles[Player]):
            Handle.Cancel()
            # maps have no built-in key removal (as of v44.00), so rebuild with only what remains
            var Remaining:[player]cancelable = map{}
            for (Key -> Value : Handles, Key <> Player):
                Kept := option{set Remaining[Key] = Value}
            set Handles = Remaining
```
- Code up to v42 has examples of `AddCamera[Camera, GlobalModifierPosition]`, **passing a modifier-position constant as the priority**. From v43 on the constant does not exist, giving 3506 Unknown identifier (Build-verified (v43.00)). Pass an explicit integer priority.

#### When using a placed camera (return success as a logic)
- This switches in a camera entity (with a `camera_component`) placed in the level. With `PushCamera` above, nothing happens when the `if` fails and the caller cannot tell. Returning success as a `logic` lets the caller branch. It is called from, for example, a switch-event handler; if `Show` returns `false`, the camera was not switched.
- When you create the camera entity at runtime, use the order in 6 (`AddEntities` -> `Sleep(0.0)` -> `AddModifier` -> `AddCamera`) with the same way of holding `Handles`. No complete runtime-creation sample is included (the kinds and order of modifiers vary by case, which goes beyond what a type check can confirm).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Own helper (not an official API)
(Agent:agent).GetCameraDirector()<decides><transacts>:camera_director_component =
    first:
        Director : Agent.FindDescendantComponents(camera_director_component)

# A component that switches a placed camera in for a player. Returns success as a logic
placed_camera_component<public> := class<final_super>(component):
    @editable
    CameraPriority<public>:int = 10

    var Handles:[player]cancelable = map{}

    # Caller: for example a handler for a switch event. false means nothing happened
    # (the camera is not on an entity / not in the scene / the director would contain itself,
    #  or the player's director could not be found)
    Show<public>(Player:player):logic =
        Hide(Player)
        if:
            Camera := Entity.GetComponent[camera_component]
            Director := Player.GetCameraDirector[]
            Handle := Director.AddCamera[Camera, CameraPriority]
            set Handles[Player] = Handle
        then:
            return true
        false

    Hide<public>(Player:player):void =
        if (Handle := Handles[Player]):
            Handle.Cancel()
            var Remaining:[player]cancelable = map{}
            for (Key -> Value : Handles, Key <> Player):
                Kept := option{set Remaining[Key] = Value}
            set Handles = Remaining

    OnEndSimulation<override>():void =
        for (Handle : Handles):
            Handle.Cancel()
        (super:)OnEndSimulation()
```

### 2. The director's own CameraModifiers do not affect the cameras it shows -> stack on Post / Presentation
- The `CameraModifiers` a director inherits from `camera_component` **are not applied to cameras added to the director** (digest (v44.00) description, release notes (v44.00)). They only decide which camera to show when a nested director has no camera of its own; for the player's own (non-nested) director, with no camera it falls back to the Fortnite camera, so they have no effect at all.
- Put a modifier that should apply to every camera the director shows on `PostCameraModifiers` or `PresentationCameraModifiers`. To apply it to one camera only, stack it on that camera's `CameraModifiers` (Main layer).
- How to use the layers (digest description): Pre = defaults common to all cameras / Main = the active camera plus its `CameraModifiers` / Post = the final gameplay state after blending between cameras (collision, recoil and the like that you do not want applied twice during a blend) / Presentation = look only (camera shake and the like, which should not affect aim or movement direction). When nested, each layer is evaluated from the outer director inward.
- `modifier_stack.AddModifier(Modifier:modifier(t))<transacts>:cancelable` takes one argument and adds to the end of the stack (since v43.10; the position argument and `FirstPosition` / `LastPosition` are not in the v44.00 digest).

```verse
# fragment
# A look-only modifier meant for every camera (for example, a shake) goes on Presentation
# Get Director with GetCameraDirector from 1. ShakeModifier is your own modifier(camera_state), made as in 3
Handle := Director.PresentationCameraModifiers.AddModifier(ShakeModifier)
# To remove it, call Handle.Cancel()
```

### 3. Custom modifiers: for a subclass whose Evaluate cannot be overridden, implement modifier(camera_state)
- `camera_modifier` is a class implementing `modifier(camera_state)` that overrides `Evaluate(InValue:camera_state)<reads>:camera_state`.
- To change behavior of a class whose `Evaluate` cannot be overridden (a `<native>` class such as the `fort_*_camera_modifier` types), do not derive from it; write your own class that implements `modifier(camera_state)` (release notes (v44.00)).
- Make a slightly changed `camera_state` by cloning with `CloneCameraState` / `CloneCameraBody` / `CloneCameraLens` first.

### 4. Build following and framing from part modifiers (official in v44.00)
- Official (no `@experimental`; digest (v44.00)): `fort_attach_to_entity_camera_modifier` (`TargetEntity`, `ShouldFollowTranslation` / `ShouldFollowOrientation`), `fort_boom_arm_camera_modifier` (rotates yaw / pitch from input, `BoomOffset`), `fort_offset_camera_modifier` (`TranslationOffset` / `RotationOffset`, `OffsetSpace` = Camera / Pivot / Global), `fort_collision_push_camera_modifier` (pushes out of walls, `IgnoreEntities(AndDescendants)`), `fort_set_translation_camera_modifier` / `fort_set_rotation_camera_modifier` (replace with global values), `fort_panning_framing_camera_modifier` / `fort_dolly_framing_camera_modifier` (fit `TargetEntities:[entity]float` to fixed screen positions).
- `experimental`: `fort_field_of_view_camera_modifier` (`FieldOfView` in radians, 16:9 basis, clamped to 1 to 179 degrees; digest (v44.00)). Do not use it on a published island; decide with `perspective_camera_component.FieldOfView` on the camera side.
- Removed: dampen rotation / translation (Build-verified (v44.00)). When you want smoothing, use the `*InterpolationSettings` (critical damper and so on) of boom arm / collision push. Unverified: whether this substitutes for dampen (the look was not checked).
- A typical third-person setup (attach then boom arm is Verified (v44.00: viewpoint read-back and what is on screen); adding offset and collision push is Unverified): attach to entity (target) -> boom arm (rotation and arm length) -> offset (over-the-shoulder and so on) -> collision push (prevents clipping through walls; you can also place it on the Post layer).
- Since v43.10, `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` / `fort_fixed_angle_camera_modifier` are `<epic_internal>` (error 3593) and cannot be used. They are not in the public v44.00 digest either.

### 5. Re-place the following camera "only when a threshold is exceeded" (when moving the camera entity by hand)
- Re-placing the Transform on the server every frame stutters at the server update interval.
- Re-place only when the movement or rotation exceeds a threshold (for example 30 cm movement / 10 degrees rotation).
- Compare angle differences with the dot product (Cos) of direction vectors rather than subtracting angles, to avoid the wrap-around at +/-180 degrees.
- In v43.00, modifiers centered on a different entity did not work, and only the manual method, "move the camera entity on the server every frame to behind the target", worked (Partially verified (v43.00, live session only), through following, facing, changing the height and releasing; the observation that modifiers centered on a different entity did not work is from the same live session). With v44.00's attach to entity + boom arm, an entity other than the player could also be followed (Partially verified (v44.00): viewpoint read-back).
- To make a viewer's camera target a different entity, do not attach a camera to the followed object; instead "swap the target of the viewer's camera" (the viewer's input and HUD stay as they are).

### 6. Pitfalls when stacking modifiers on a runtime-created camera (Partially verified (v43.00, a camera following a body driven by custom physics, Orbit at the time). Unverified in v44.00)
- **Put the camera entity into the scene before stacking.** Modifiers stacked before it was in the scene had no effect, and the camera stayed at the followed entity's position (the feet), becoming first person. It worked in this order: put it in the scene (`AddEntities`), then after `Sleep(0.0)` in `OnSimulate`, `AddModifier` -> `AddCamera`. `AddCamera` also fails for a camera whose entity is not in the scene (digest (v44.00)).
- **With collision on, it became first person only while grounded.** `EnableCollision := false` fixed it. What it was hitting is unconfirmed. Unverified: where the collision starts when following something other than a Fortnite character.
- **Do not place the rotation center at the feet.** The root of a body (the feet) can sink slightly into the floor while grounded. Create an entity "N cm above the feet" as a child of the body and use it as `TargetEntity`.
- The Transform of a `camera_component` entity does not represent the "viewing position" after modifiers have moved it. Check the visible position on the client screen.
- Diagnostic tip: when it looks first person, first separate out "which camera is active". If the standard camera of the owner's Fortnite character (stopped and hidden) is active, it looks like a first-person view showing nothing.

### 7. FOV, clipping planes and physical cameras (digest (v44.00))
- `perspective_camera_component.FieldOfView` is in **radians** (horizontal field of view on a 16:9 basis; on ultrawide screens it widens by Hor+). The default was 1.570796 (= pi/2) (Partially verified (v43.12): the default was read once). Degrees to radians: `Deg * PiFloat / 180.0`.
- `camera_component.NearClippingPlaneDistance` is `var ...:?float` (`@editable`). If `false`, the default setting is used. `camera_state.NearClippingPlaneDistance` is also `?float`.
- Far clipping (`FarClippingPlaneDistance`) does not exist as of v44.00 (removed in the digest and in the release notes).
- Physical camera: `camera_body.ISO` / `ShutterSpeed` (seconds) affect exposure only when `camera_state.PhysicalCameraWeight` exceeds 0.5. `camera_lens.FocusDistance:?float` (cm; no depth of field if unset).

```verse
# fragment
# FOV and near clipping plane (example)
set Camera.FieldOfView = 90.0 * PiFloat / 180.0
set Camera.NearClippingPlaneDistance = option{10.0}
```

### 8. The player's facing and interaction distance follow the Fortnite camera (known limitation in the release notes (v44.00))
- Even when a Scene Graph camera is shown, the direction the character faces and the interaction distance are decided by the Fortnite camera behind it. Controls drift in top-down or side-scrolling views.
- Workaround (release notes): place a **Third Person Controls device** or a **Side Scroller Controls device** so the Fortnite-side camera and controls are close to how you present the view. Unverified: which combination of settings is enough was not checked in game.
- In v43.00 this was observed as a bug, "interaction is hard while a Scene Graph camera is in use (avoided by adding a third-person setup)". It appears to be the same cause.

### 9. Publishing and experimental
- The v44.00 release notes announce that an island using camera components, part modifiers and the modifier stack can be published. Unverified: whether a real publish validation passes was not checked.
- Using even one `@experimental` type, including `fort_field_of_view_camera_modifier`, blocks publishing. Before publishing, cross-check the `@experimental` declarations against your `.verse` files.
- On an existing island where camera parts were commented out and set aside to avoid experimental (a scheme that keeps classes, `@editable` and enums and removes only the parts touching experimental), they can be restored in v44.00. However, do not restore lines that used the dampen modifiers or Far clipping; replace them.
- The set-aside procedure (Partially verified (v43.12)): do not delete classes, `@editable` or enums, so that placed components are not dropped on save. For prefab-derived entities, remove them from the prefab itself (removing only the instance brings it back). With experimental off, MCP `RemoveComponent` rejects the class as "excluded by class filter", so remove it with editor Python, then `ApplyPrefabEdits` and save.

### 10. Blends and volumes (Official docs sample walkthrough; not checked in a live session)
- A standard camera switches with a 0.2 second linear blend. There are four blend types, Cut / Linear / SmoothStep / SmootherStep, and the length is given in seconds.
- To specify the next blend at runtime, use a blended camera that implements the `transition_configurable` interface (the blended_*_camera_component classes in the official sample have that shape).
- `trigger_camera_volume_component` adds its camera, with a priority, to the player's own director only while the player is inside the volume. The default priority is 100. Among overlapping volumes the higher priority wins, and leaving it returns to the lower one.
- `VolumeOccupancy` in the official sample keeps enter and exit one-to-one even if the same player is reported twice, for example on respawn. It is a useful reference when adding and removing cameras on volume enter and exit.
- Disputed: the description of the trigger camera volume in the [official documentation](https://dev.epicgames.com/documentation/fortnite/scene-graph-cameras-in-fortnite) lists `FarClippingPlaneDistance` as settable, but it was removed in v44.00 (section 7), which conflicts with the digest and release notes. The official page is out of date.

### Differences by version
- Up to v42: FOV was `perspective_camera_component.FieldOfViewDegrees` (degrees). Modifier positions were specified with the constants `GlobalModifierPosition` / `VisualModifierPosition`, also passed as the `AddCamera` priority (3506 in v43).
- Up to v43.00: the position was given with `AddModifier(Modifier, Position:rational)` (the stack had `FirstPosition` / `LastPosition`). The orbit / fixed point / fixed angle modifiers were usable.
- Up to v43.12: camera components and modifiers were `@experimental` and using them blocked publishing. The `fort_dampen_*` modifiers and `FarClippingPlaneDistance:float` existed, and `NearClippingPlaneDistance` was `float`. In v43.00 there was a bug where Scene Graph cameras did not take effect on public servers (it was announced as fixed in v43.10).

## Anti-patterns
- Discarding the return value of `AddCamera` (you can no longer remove it).
- Calling `GetCameraDirector` as if it were an official API (you need your own extension function).
- Stacking on the player's director `CameraModifiers` and expecting it to affect the camera being shown (stack on Post / Presentation).
- Re-placing a following camera every frame.
- Putting a value in degrees into `FieldOfView`.
- Using `fort_field_of_view_camera_modifier` on a published island (experimental as of v44.00).

## Related
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [02_SceneGraphDesign/RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
