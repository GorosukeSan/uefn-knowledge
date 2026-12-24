# animation_controller

> Summary: Moves a prop along a path you set: a platform that goes back and forth, a spinning obstacle, an opening gate, all without code that runs every frame.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/CreativeAnimation`

## How to use it
Get it from a prop with [GetAnimationController](../creative_prop/GetAnimationController.md). Pass the movement as an array of [keyframe_delta](../keyframe_delta/README.md) and start it with `Play()`.

This raises a gate over three seconds and reports when it is fully open.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

OpenGate(Gate:creative_prop)<suspends>:void =
    Lift := keyframe_delta:
        DeltaTransform := transform{Translation := vector3{Up := 400.0}}
        Time := 3.0
        Interpolation := InterpolationTypes.EaseInOut
    if (Controller := Gate.GetAnimationController[]):
        Controller.SetAnimation(array{Lift}, ?Mode := animation_mode.OneShot)
        Controller.Play()
        Result := Controller.AwaitNextKeyframe()
        if (Result = await_next_keyframe_result.KeyframeReached):
            Print("The gate is open")
```

`SetAnimation` alone does not move anything. The prop stays still until you call `Play()`.

## Behavior and notes
### Pausing and stopping
After `Pause()`, `Play()` carries on from where it stopped.

Use `Stop()` only to stop the prop. The digest says it also returns the prop to its first position, but when it was called mid-movement in v44.00, the prop stayed where it stopped. To send it back, save `GetGlobalTransform()` before you start and call `TeleportTo[]` after `Stop()`.

### Do not move it another way while it plays
When a playing prop was moved with `TeleportTo[]`, `AwaitNextKeyframe()` had not returned after five seconds (v44.00). Call `Stop()` first.

### Events
- `KeyframeReachedEvent` passes the number of the keyframe and whether the prop is moving in reverse. Numbers start at 1. Only the return to the first position in `PingPong` is 0.
- `MovementCompleteEvent` fires only for `OneShot`. For repeating movement, use `KeyframeReachedEvent`.

### Props that cannot be animated
Walls attached to buildings, treasure chests and llamas cannot. Props with "Register with Structural Grid" turned on in UEFN also end up as `InvalidObject`.

## Declaration
```verse
# Used to move and animate the position of `creative_prop` objects.
# * See `creative_prop.GetAnimationController` for information on acquiring an instance of an
# `animation_controller` for a given `creative_prop`.
# * See `SetAnimation` for details on authoring movement and animations.
animation_controller<native><public> := class<epic_internal>:
    # Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
    AwaitNextKeyframe<native><public>()<suspends>:await_next_keyframe_result

    # Starts or resumes playback of the animation.
    Play<public>():void = external {}

    # Pauses the animation if it is already playing.
    Pause<public>():void = external {}

    # Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
    Stop<public>():void = external {}

    # Returns the current state of this `animation_controller`.
    GetState<native><public>()<transacts>:animation_controller_state

    # Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Dispose` or through any external system.)
    IsValid<native><public>()<transacts><decides>:void

    # Sets the animation for the `animation_controller`. Animations are processed in the order provided in `Keyframes`. See notes in `keyframe_delta` and `animation_mode` for more details on controlling the animations.
    SetAnimation<public>(Keyframes:[]keyframe_delta, ?Mode:animation_mode):void = external {}

    # Signaled each time a keyframe is reached. Callback(KeyframeIndex:int, InReverse:logic). Note that the KeyframeIndex in the callback is generally in [1, NumDeltaKeyframes] except that in a PingPong animation the final keyframe played in reverse is identified as index 0. This is because SetAnimation takes *delta* keyframes whereas this event notifies the listener that a specific keyframe has been reached.
    KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}

    # Signaled when the entire animation is complete. This will only fire for `OneShot` animations.
    MovementCompleteEvent<native><public>:listenable(tuple()) = external {}

    # Signaled when the state has changed. Use `GetState` to get the new state.
    StateChangedEvent<native><public>:listenable(tuple()) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `KeyframeReachedEvent` | `listenable(tuple(int, logic))` | Reached a keyframe (number, in reverse or not) |
| `MovementCompleteEvent` | `listenable(tuple())` | A one-time animation finished |
| `StateChangedEvent` | `listenable(tuple())` | The state changed |

## Functions
| Function | Description |
| --- | --- |
| `SetAnimation` | Sets the movement and how it repeats |
| `Play` | Starts, or resumes |
| `Pause` | Pauses |
| `Stop` | Stops. Move the prop back yourself |
| `AwaitNextKeyframe` | Waits for the next keyframe. Returns at once if nothing is playing |
| `GetState` | Returns the current state |
| `IsValid` | Succeeds while the prop still exists |

## Related
- [keyframe_delta](../keyframe_delta/README.md)
- [animation_mode](../animation_mode/README.md)
- [InterpolationTypes](../InterpolationTypes/README.md)
- [Motion for appearing, disappearing and floating](../../../uefn/03_UI_Presentation/PropMotionPresentation.md)
