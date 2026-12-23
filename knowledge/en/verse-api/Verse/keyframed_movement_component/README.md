# keyframed_movement_component

> Summary: Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
# Provides teleportation and simple keyframe-based animation for an entity. Animations play back in the Pre-Physics tick phase. When animating an entity with a parent_constraint, animation will be relative to the parent entity.
keyframed_movement_component<native><public> := class<final><final_super>(component):
    # Pause movement. Subsequently calling Play() will resume from the point in the animation when it was paused.
    Pause<native><public>():void

    # Begin or resume playback.
    Play<native><public>():void

    # Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
    Stop<public>():void = external {}

    # Stop and reset transform to the initial state. Subsequently calling Play() will begin the animation anew.
    Stop<native><public>(BlendOutTime:float):void

    # Get the event that fires when the animation is Stopped.
    StoppedEvent<native><public>:listenable(tuple()) = external {}

    # Get the event that fires when the animation begins or resumes Playing.
    PlayedEvent<native><public>:listenable(tuple()) = external {}

    # Get the event that fires when the animation is Paused.
    PausedEvent<native><public>:listenable(tuple()) = external {}

    # Is the animation currently playing?
    IsPlaying<native><public>()<decides><reads>:void

    # Is the animation paused?
    IsPaused<native><public>()<decides><reads>:void

    # Gets the duration in seconds this keyframed movement will take. Fails if a fixed duration is not known (ex: looping animations).
    var<private> Duration<native><public>:?float = external {}

    # Get the event that fires when the animations ends, failing if the animation is of infinite duration
    FinishedEvent<native><public>:listenable(tuple()) = external {}

    # Stop any ongoing animation, sets the animation path and rebases it relative to the actor's current transform. Does not start playing until you call Play().
    SetKeyframes<native><public>(RelativeKeyframes:[]keyframed_movement_delta, PlaybackMode:keyframed_movement_playback_mode):void

    # Is there a valid set of playable keyframes?
    HasValidAnimation<native><public>()<decides><reads>:void

    # Signaled when any keyframe is reached. (Keyframe:int, IsReversed:logic).
    KeyframeReachedEvent<native><public>:listenable(tuple(int, logic)) = external {}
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

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# 1 秒で 100cm 上がって止まる動きを仕込んで再生する
Rise(E:entity):void =
    if (Mover := E.GetComponent[keyframed_movement_component]):
        Mover.SetKeyframes(
            array{keyframed_movement_delta{Transform := transform{Translation := vector3{Up := 100.0}}, Duration := 1.0}},
            oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
```
