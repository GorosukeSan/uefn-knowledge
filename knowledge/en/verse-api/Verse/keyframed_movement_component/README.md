# keyframed_movement_component

> Summary: Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph/KeyframedMovement`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
keyframed_movement_component<native><public> := class<final><final_super>(component):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StoppedEvent` | `StoppedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation is Stopped. |
| `PlayedEvent` | `PlayedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation begins or resumes Playing. |
| `PausedEvent` | `PausedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animation is Paused. |
| `Duration` | `var<private> Duration<native><public>:?float = external {}` | Gets the duration in seconds this keyframed movement will take. Fails if a fixed duration is not known (ex: looping animations). |
| `FinishedEvent` | `FinishedEvent<native><public>:listenable(tuple()) = external {}` | Get the event that fires when the animations ends, failing if the animation is of infinite duration |
| `KeyframeReachedEvent` | `KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}` | Signaled when any keyframe is reached. (Keyframe:int, IsReversed:logic). |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Pause](Pause.md) | Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused. |
| [Play](Play.md) | Begin or resume playback. |
| [Stop](Stop.md) | Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew. |
| [IsPlaying](IsPlaying.md) | Is the animation currently playing? |
| [IsPaused](IsPaused.md) | Is the animation paused? |
| [SetKeyframes](SetKeyframes.md) | Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not s |
| [HasValidAnimation](HasValidAnimation.md) | Is there a valid set of playable keyframes? |
