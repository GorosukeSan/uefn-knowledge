# keyframed_movement_component

> Summary: Moves an entity along a path you define in advance. Use it for lifts, opening doors, platforms that go back and forth and anything else whose movement is known from the start.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## When to use it
Compared with calling `SetGlobalTransform` every frame, you hand over the whole movement at once. You do not write the speed calculation or the loop yourself. When a platform was moved 600 cm forward and up in v44.10, the person standing on it was carried along.

It does not suit things whose destination changes, such as an enemy chasing a player. For those, write the position every frame.

## How to use it
Add this component to the entity, pass the movement with [SetKeyframes](SetKeyframes.md), then call `Play()`. This lift alternates between up and down each time it is called.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# Goes on the lift entity together with a keyframed_movement_component
lift_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 400.0

    @editable
    MoveSeconds:float = 2.0

    # Signaled by whoever calls the lift
    Called<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            loop:
                Called.Await()
                MoveAndWait(Mover, HeightCentimeters)
                Called.Await()
                MoveAndWait(Mover, -HeightCentimeters)
        else:
            Print("lift: keyframed_movement_component is missing")

    MoveAndWait(Mover:keyframed_movement_component, UpCentimeters:float)<suspends>:void =
        # Written as a difference from the current pose. Scale 0 means no change in size
        Delta := transform:
            Translation := vector3{Up := UpCentimeters}
            Scale := vector3{}
        Step := keyframed_movement_delta{Transform := Delta, Duration := MoveSeconds}
        Mover.SetKeyframes(array{Step}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```

`FinishedEvent` tells you that it has arrived. It stays correct even if the lift is paused on the way, so it is safer than waiting with `Sleep(MoveSeconds)`.

## Behavior and notes
| Operation | Entity position | Next `Play()` |
| --- | --- | --- |
| `Pause()` | Stays where it is | Continues |
| `Stop()` | Stays where it is | Starts from the beginning |

The digest says `Stop()` resets the transform to the initial state, but in v44.10 the entity stayed where it was, both when stopped partway and when `Stop()` was called after the movement had finished. To put it back, place it with `SetGlobalTransform` after `Stop()`. To return it smoothly, pass the difference from the current position to the original one to `SetKeyframes` and play it as a short one-shot movement.

`IsPlaying[]` fails while paused and after the movement has finished. Use `IsPaused[]` to tell whether it is only paused.

`Play()` and `SetKeyframes` cannot be rolled back, so they cannot appear in an `if` condition. Put only checks such as `GetComponent[]` in the `if` and call them in the body.

A `SetGlobalTransform` during playback is overwritten by the movement on the next frame. Stop it first with `Stop()` or `Pause()`. Even if you place the entity somewhere else after `Stop()`, the next `Play()` moves from the original start.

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
| Field | Description |
| --- | --- |
| `StoppedEvent` | Sent when it is stopped |
| `PlayedEvent` | Sent when it starts or resumes |
| `PausedEvent` | Sent when it is paused |
| `Duration` | Total seconds. Set for one-shot movement, empty for loop and ping-pong |
| `FinishedEvent` | Sent when the movement reaches its end |
| `KeyframeReachedEvent` | Sends the index and whether it is running in reverse at every keyframe |

## Functions
| Function | Description |
| --- | --- |
| `Pause` | Pauses in place |
| `Play` | Starts, or continues if paused |
| `Stop` | Stops in place. The next `Play()` starts over |
| `IsPlaying` | Succeeds while it is moving |
| `IsPaused` | Succeeds while it is paused |
| [SetKeyframes](SetKeyframes.md) | Sets the path and how it repeats |
| `HasValidAnimation` | Succeeds if a movement has been set |

## Related
- [Platform that goes back and forth](../../../uefn/06_Samples/MovingPlatform.md)
