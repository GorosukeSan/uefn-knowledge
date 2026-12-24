# camera_director_component

> Summary: Chooses which camera is shown, by priority. Each player has one, and passing a camera to `AddCamera[]` changes that player's view.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Every Scene Graph camera reaches the screen through a director. You normally do not add one yourself. Find the one each player already has.

It is also where to add a shake or wall avoidance that should apply to every camera, instead of adding it to each camera.

## How to use it
This lookout shows its view for a while to whoever interacts with it. Put the component on an entity that also has a camera and an [interactable_component](../interactable_component/README.md).

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

lookout_component<public> := class<final_super>(component):
    @editable
    ShowSeconds<public>:float = 5.0

    # The camera with the higher number is shown
    @editable
    CameraPriority<public>:int = 10

    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                spawn{ShowTo(Agent)}

    ShowTo(Agent:agent)<suspends>:void =
        if:
            Camera := Entity.GetComponent[camera_component]
            Director := GetDirector[Agent]
            Handle := Director.AddCamera[Camera, CameraPriority]
        then:
            defer:
                Handle.Cancel()
            Sleep(ShowSeconds)

    # A player's director is the only one among the agent's descendants
    GetDirector(Agent:agent)<transacts><decides>:camera_director_component =
        first:
            Director : Agent.FindDescendantComponents(camera_director_component)
```

The `cancelable` returned by `AddCamera[]` is what removes that camera. If you throw it away you cannot remove it, so cancel it in a `defer` as above, or keep it in a per-player map when an event ends the view. When no cameras are left, the view returns to the standard Fortnite camera.

### Choosing priorities
The camera with the highest priority is shown. Leave gaps, such as 0 for the usual view, 10 for an area and 100 for a cutscene. When the cutscene is canceled, the view falls back to the highest one that remains. The type is `rational`, so you can pass an `int` directly, and negative numbers and `1/2` also work.

### Applying parts to every camera
Add parts ([camera_modifier](../camera_modifier/README.md)) with `AddModifier` to the layer that fits. Layers are evaluated from top to bottom.

| Layer | Good for |
| --- | --- |
| `PreCameraModifiers` | Defaults shared by all cameras |
| (`CameraModifiers` of the shown camera) | Following and framing for that camera only |
| `PostCameraModifiers` | Wall avoidance, weapon recoil. Runs once, on the blended result |
| `PresentationCameraModifiers` | Purely visual effects such as shake |

## Behavior and notes
- `AddCamera[]` fails when the camera is not on an entity, when that entity is not in the scene, or when a director would end up inside itself. When you create a camera at runtime, put it in the scene with `AddEntities` before passing it.
- The director's own `CameraModifiers` do not run on the cameras you add. They only shape what a nested director shows while it has no camera, so adding to them on a player's director does nothing.
- In v44.00, half a second after adding a camera with priority 100, `GetViewLocation()` of `fort_character` had changed too. Code that uses the view location is affected by camera switches.
- Adding the same camera twice returns two `cancelable`s, and the camera stays until both are canceled. Cancel the previous one before adding again.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Responsible for selecting a camera and blending when the active camera changes.
# The execution of the camera director is split into multiple layers.
# 
# * The Pre-Camera layer - These modifiers run before everything else and allow default values to be set before the rest of the camera system evaluates.
# * The Main layer - The camera_component with the highest priority (defined by the priority given to AddCamera) executes here.
# * The Post-Camera layer - These modifiers run on the accumulated result of the PreCamera and Main layers. This layer runs after any blending that may occur between active cameras, if we are currently transitioning between active camera_components. Intended to be the final Gameplay state of the camera system.
# * The Presentation layer - These modifiers run on the accumulated result of the PreCamera, Main layer and Post-Camera layers. Intended for cosmetic effects like camera shake, that don't affect gameplay.
# 
# Since a camera_director_component is a camera_component, camera directors can be nested.
# If the active camera is a camera director, then each layer of the entire active camera system will be evaluated in order.
# The entire Pre-Camera layer of all directors will evaluate, starting with the outermost director.
# The active camera of the innermost director will then evaluate.
# The entire Post-Camera layer of all directors will evaluate, starting with the outermost director.
# The entire Presentation layer of all directors will evaluate, starting with the outermost director.
# 
# The CameraModifiers modifier stack that a camera_director_component inherits from camera_component never runs on the cameras added to the director.
# It only defines the camera that a nested director shows while it has no active camera. That camera starts from the global transform of the director's entity.
# A director that isn't nested, such as a player's own director, returns control to the game's own camera when it has no cameras, so its CameraModifiers have no effect.
# To apply modifiers to every camera a director shows, add them to PostCameraModifiers or PresentationCameraModifiers instead.
camera_director_component<native><public> := class<final_super>(camera_component):
    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run on the Pre-Camera layer before any camera_components are evaluated.
    # Useful for setting default values that you want to be shared by the entire camera system.
    PreCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run after the Pre-Camera and Main layers (the active camera_component) have been evaluated.
    # In the case where we are blending between cameras, the Post Camera modifiers will run on the blended output state after all blending cameras have been evaluated.
    # The Post Camera layer is useful for modifiers that you don't want to run multiple times when blending. Such as collision detection, or weapon recoil.
    PostCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run after the Pre-Camera, Main and Post-Camera layers.
    # The Presentation layer is intended to be used for purely cosmetic effects like camera shake. In future the intention is that you can use the PostCameraModifiers layer to define the "Gameplay" state of the camera system (for uses like aiming and character movement).
    # Purely cosmetic effects that you don't want to affect the player's aim or movement direction can live in the Presentation layer.
    PresentationCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    # Add a camera to the director. The camera with the highest priority will be chosen to be the active camera.
    # Fails if:
    #  * `Camera` is not added to an entity.
    #  * The entity `Camera` is attached to is not in the scene.
    #  * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself.
    # Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
    AddCamera<native><public>(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PreCameraModifiers` `@editable` | `modifier_stack(camera_state)` | The layer evaluated before any camera. |
| `PostCameraModifiers` `@editable` | `modifier_stack(camera_state)` | The layer evaluated after the camera and any blending. |
| `PresentationCameraModifiers` `@editable` | `modifier_stack(camera_state)` | The last layer, for visuals only. |

## Functions
| Function | Description |
| --- | --- |
| `AddCamera` | Adds a camera with a priority and returns a `cancelable` that removes it. Fails if it cannot be added. |

## Related
- [camera_component](../camera_component/README.md)
- [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [learn: switching the view](https://learn.gorosuke.net/en/component-docs/camera/camera-director-component/)
