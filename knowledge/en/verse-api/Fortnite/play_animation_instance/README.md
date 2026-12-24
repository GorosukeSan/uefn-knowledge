# play_animation_instance

> Summary: One running animation. Use it to stop the animation, wait for the end or check how far along it is.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Animation/PlayAnimation`

## How to use it
`Play` on [play_animation_controller](../play_animation_controller/README.md) returns it. This keeps a working animation going until a job is done, then stops it.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

WorkUntil(Controller:play_animation_controller, WorkLoop:animation_sequence, DoneEvent:awaitable(tuple()))<suspends>:void =
    Instance := Controller.Play(WorkLoop, ?PlayCount := 1000.0)
    defer:
        Instance.Stop()
    race:
        DoneEvent.Await()
        # Also ends if another animation takes over
        Instance.Await()
```

To stop the animation, call `Stop()` on the value `Play` returned. `play_animation_controller` itself has no function for stopping, so keep that value if you plan to stop early.

## Behavior and notes
- `IsPlaying[]` also succeeds while blending (`BlendingIn` and `BlendingOut`).
- There is no pause (v44.10). To hold a pose, play with a very small `?PlayRate`.
- To line up the next move, `BlendingOutEvent` comes earlier than `CompletedEvent`. It fires as the character starts to return to its normal pose.
- `BlendedInEvent` fires once blending in has finished and the animation fully drives the pose.

## Declaration
```verse
# An animation instance created from play_animation_controller.Play that can be queried and manipulated.
play_animation_instance<native><public> := class<epic_internal>:
    # Returns the state of the animation playback.
    GetState<native><public>()<transacts>:play_animation_state

    # Stops the animation.
    Stop<native><public>():void

    # Event triggered when the animation is completed.
    CompletedEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation is interrupted.
    InterruptedEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation has finished to blend out.
    BlendedInEvent<native><public>:listenable(tuple()) = external {}

    # Event triggered when the animation is beginning to blend out.
    BlendingOutEvent<native><public>:listenable(tuple()) = external {}

    # Helper function that waits for the animation to complete or be interrupted.
    Await<public>()<suspends>:play_animation_result = external {}

    # Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
    IsPlaying<public>()<transacts><decides>:void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `CompletedEvent` | `listenable(tuple())` | Played to the end |
| `InterruptedEvent` | `listenable(tuple())` | Was interrupted |
| `BlendedInEvent` | `listenable(tuple())` | Finished blending in |
| `BlendingOutEvent` | `listenable(tuple())` | Started blending out |

## Functions
| Function | Description |
| --- | --- |
| `Stop` | Stops the animation |
| `Await` | Waits until it ends or is interrupted and returns how it ended |
| `IsPlaying` | Succeeds while it is playing |
| `GetState` | Returns the current state |

## Related
- [play_animation_controller](../play_animation_controller/README.md)
- [play_animation_state](../play_animation_state/README.md)
- [play_animation_result](../play_animation_result/README.md)
