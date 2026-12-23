# Move doors and platforms smoothly

> Summary: For moving something over a set time with acceleration and deceleration instead of an instant teleport.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background
Updating the position bit by bit in your own loop is tedious, and accepting input while moving can leave the object at an odd height.

## Solution
### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# A door that glides up or down on each interaction
sliding_door_component := class<final_super>(component):

    # Height to rise (cm)
    @editable
    RiseHeight:float = 300.0

    @editable
    MoveSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Mover := Entity.GetComponent[keyframed_movement_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Move(Mover, RiseHeight)
                Interactable.SucceededEvent.Await()
                Move(Mover, -RiseHeight)

    # Moves by Offset from the current position and waits until done
    Move(Mover:keyframed_movement_component, Offset:float)<suspends>:void =
        Delta := keyframed_movement_delta:
            # Scale is the amount added, so use 0. If omitted it is 1 and the object grows on every move
            Transform := transform{Translation := vector3{Up := Offset}, Scale := vector3{}}
            Duration := MoveSeconds
            Easing := ease_in_out_cubic_bezier_easing_function{}
        Mover.SetKeyframes(array{Delta}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```

### How it flows
1. At the start, fetch the `interactable_component` and the `keyframed_movement_component` of the same entity.
2. Await an interaction, move up with `Move` and wait until it finishes.
3. Await another interaction and move down, then repeat.
4. `Move` builds one offset keyframe, sets it, plays it and awaits `FinishedEvent`.

No variable remembers whether the next move is up or down; the line the code is on does. Two `Await`s and two `Move`s in order give the alternation.

### Explanation
#### Start only when both parts exist
```verse
# fragment
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Mover := Entity.GetComponent[keyframed_movement_component]
        then:
```
Nothing works if either is missing, so they share one condition. The `loop` goes under `then:`: a condition is a failure context and cannot wait.

#### Express direction by the order of lines in the loop
```verse
# fragment
            loop:
                Interactable.SucceededEvent.Await()
                Move(Mover, RiseHeight)
                Interactable.SucceededEvent.Await()
                Move(Mover, -RiseHeight)
```
A flag such as `IsRaised` can drift from the real position when an update is forgotten. In this shape, raising is always followed by lowering. It cannot express turning back halfway through a move.

While `Move` runs nobody is awaiting `SucceededEvent`, so input during movement is not picked up and no extra guard against double movement is needed.

#### Keep "wait until done" inside Move
```verse
# fragment
        Mover.SetKeyframes(array{Delta}, oneshot_keyframed_movement_playback_mode{})
        Mover.Play()
        Mover.FinishedEvent.Await()
```
`SetKeyframes` only configures; movement starts at `Play`. With the wait inside the function, the door has finished moving when `Move` returns. That `Await` is why the function is `<suspends>`.

`SetKeyframes` stops any animation in progress and rebases on the current transform ([SetKeyframes](../../verse-api/Verse/keyframed_movement_component/SetKeyframes.md)). Stacking offsets mid-move would drift the destination, which is why the next input waits.

#### Pass zero scale in the offset
```verse
# fragment
            # Scale is the amount added, so use 0. If omitted it is 1 and the object grows on every move
            Transform := transform{Translation := vector3{Up := Offset}, Scale := vector3{}}
```
A keyframe is a difference from the current state. +300 and -300 make the round trip, and to keep the size you add zero. The default `Scale` of a `transform` is 1, so writing only the translation means something else.

#### Choose a playback with an end
`oneshot` is used because it ends and `FinishedEvent` arrives. `loop` and `pingpong` playback never end, so awaiting them the same way would never reach the next line. Use those for things like a platform that keeps going and needs no wait.

### How to place it
1. On the door entity, add keyframed_movement_component and basic_interactable_component besides the mesh_component.
2. Add sliding_door_component to the same entity.
3. Set the height (cm) in RiseHeight and the duration in MoveSeconds (greater than 0).

### Variations
#### Keep going back and forth
```verse
# fragment: a platform that keeps going back and forth with no input
    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Delta := keyframed_movement_delta:
                Transform := transform{Translation := vector3{Up := RiseHeight}, Scale := vector3{}}
                Duration := MoveSeconds
                Easing := ease_in_out_cubic_bezier_easing_function{}
            Mover.SetKeyframes(array{Delta}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```
The pingpong mode repeats the trip and the return. FinishedEvent does not arrive for endless playback, so do not await it.

#### Move a device-style prop
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# Moves a prop to a marker's position and rotation (without Scene Graph)
prop_tween_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Target:creative_prop = creative_prop{}

    @editable
    Goal:creative_prop = creative_prop{}

    @editable
    MoveSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        loop:
            StartButton.InteractedWithEvent.Await()
            if (Target.IsValid[], Goal.IsValid[]):
                GoalTransform := Goal.GetTransform()
                Target.MoveTo(GoalTransform.Translation, GoalTransform.Rotation, MoveSeconds)
```
A creative_prop has MoveTo. A marker prop defines the destination without typing numbers. Reading the transform of a destroyed prop is a runtime error, so IsValid is checked first.

## Anti-patterns
- Expecting Stop to return to the start: it has been recorded to stop in place. Play the reverse movement instead. See [Stop](../../verse-api/Verse/keyframed_movement_component/Stop.md).
- Calling SetKeyframes without Play.
- Placing it where players can get caught without testing; that behavior has not been checked.

Verification: the two samples are type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
- [keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md)
- [Character movement workarounds](../04_Gameplay_Platform/CharacterMovementWorkarounds.md)
