# play_animation_instance

> Summary: An animation instance created from play_animation_controller.Play that can be queried and manipulated.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Animation/PlayAnimation`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CompletedEvent` | `CompletedEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is completed. |
| `InterruptedEvent` | `InterruptedEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is interrupted. |
| `BlendedInEvent` | `BlendedInEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation has finished to blend out. |
| `BlendingOutEvent` | `BlendingOutEvent<native><public>:listenable(tuple()) = external {}` | Event triggered when the animation is beginning to blend out. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetState](GetState.md) | Returns the state of the animation playback. |
| [Stop](Stop.md) | Stops the animation. |
| [Await](Await.md) | Helper function that waits for the animation to complete or be interrupted. |
| [IsPlaying](IsPlaying.md) | Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
