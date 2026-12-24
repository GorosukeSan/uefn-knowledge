# camera_modifier

> Summary: The base for parts that change what a camera shows. Derive from it and override `Evaluate` to make your own.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Fortnite provides parts for common needs such as following, offsetting and avoiding walls. Look there first.

| What you want | Part |
| --- | --- |
| Follow a person or object | [fort_attach_to_entity_camera_modifier](../../Fortnite/fort_attach_to_entity_camera_modifier/README.md) |
| Orbit with the player's input | [fort_boom_arm_camera_modifier](../../Fortnite/fort_boom_arm_camera_modifier/README.md) |
| Shift the position or rotation | [fort_offset_camera_modifier](../../Fortnite/fort_offset_camera_modifier/README.md) |
| Fix the position | [fort_set_translation_camera_modifier](../../Fortnite/fort_set_translation_camera_modifier/README.md) |
| Fix the rotation | [fort_set_rotation_camera_modifier](../../Fortnite/fort_set_rotation_camera_modifier/README.md) |
| Stay out of walls | [fort_collision_push_camera_modifier](../../Fortnite/fort_collision_push_camera_modifier/README.md) |
| Turn the camera to keep a target framed | [fort_panning_framing_camera_modifier](../../Fortnite/fort_panning_framing_camera_modifier/README.md) |
| Slide the camera to keep a target framed | [fort_dolly_framing_camera_modifier](../../Fortnite/fort_dolly_framing_camera_modifier/README.md) |

Write your own for a rule none of these cover, such as "never go below a certain height".

## How to use it
`Evaluate` receives the [camera_state](../camera_state/README.md) after the parts before it, and what you return goes to the next part. This part keeps the camera from going below a set height.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Changes only the location and copies everything else
MakeMovedState<constructor>(Source:camera_state, Location:vector3)<computes> := camera_state:
    RenderLocation := Location
    CloneCameraState<constructor>(Source)

# Keeps the camera at or above a height
floor_limit_modifier := class(camera_modifier):
    MinUp:float

    Evaluate<override>(InValue:camera_state)<reads>:camera_state =
        Location := InValue.RenderLocation
        if (Location.Up < MinUp):
            MakeMovedState(InValue, vector3{Left := Location.Left, Up := MinUp, Forward := Location.Forward})
        else:
            InValue

# Put it on the same entity as the camera
floor_limit_component<public> := class<final_super>(component):
    @editable
    MinUp<public>:float = 100.0

    var Added:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[camera_component]):
            Handle := Camera.CameraModifiers.AddModifier(floor_limit_modifier{MinUp := MinUp})
            set Added = option{Handle}

    OnEndSimulation<override>():void =
        if (Handle := Added?):
            Handle.Cancel()
        set Added = false
        (super:)OnEndSimulation()
```

`AddModifier` adds to the end, so parts run in the order you add them. To follow first and then limit the height, add the following part first. Cancel the returned `cancelable` to remove a part.

Add it to a camera's `CameraModifiers` to affect only that camera, or to `PostCameraModifiers` or `PresentationCameraModifiers` of [camera_director_component](../camera_director_component/README.md) to affect every camera.

## Behavior and notes
- Building a `camera_state{…}` from scratch resets every field you leave out. In v44.00 a projection width of 77 became 1000. Copy with `CloneCameraState` as above and write only what changes.
- When a part overrides `Evaluate`, that camera is computed on the server and the result is sent to the player. It can feel slower to respond than a camera built only from the provided parts ([official documentation](https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite)). Prefer the provided parts for cameras that follow quick input.
- Always derive from `camera_modifier`. A class that implements `modifier(camera_state)` directly can be added, but has no effect on the camera.
- Do not call `Evaluate` yourself. In v44.00 the `fort_*` parts returned the input unchanged when called from Verse, and calling it through a camera that was not on screen made the session drop. Add the part and check it on screen.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4110}
# Base class for objects that can modify the output state of a camera.
camera_modifier<native><public> := class(modifier(camera_state)):
    Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}` (usable in projects uploaded with v41.10 or later)

## Functions
| Function | Description |
| --- | --- |
| `Evaluate` | Receives the state so far and returns the changed one. Returns it unchanged unless overridden. |

## Related
- [camera_state](../camera_state/README.md)
- [camera_modifier_stack](../camera_modifier_stack/README.md)
- [Scene Graph cameras](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
