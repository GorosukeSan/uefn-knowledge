# A platform that moves back and forth

> Summary: For a platform or lift built from a Scene Graph entity that goes and returns, pausing at both ends.
> Applies to: UEFN v44.10 | Confidence: Unverified (the code is type-checked only; not run in UEFN)

## Problem / Background

Writing the position every frame by hand takes more code, and pauses at the ends need extra timing logic.

## Solution

### Sample
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

# Add to the platform entity together with keyframed_movement_component
moving_platform_component<public> := class<final_super>(component):
    # How far it moves from where you placed it (cm)
    @editable
    Offset:vector3 = vector3{Up := 300.0}

    # Seconds for one way
    @editable
    MoveSeconds:float = 3.0

    # Seconds to wait at both ends
    @editable
    WaitSeconds:float = 1.0

    OnSimulate<override>()<suspends>:void =
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            # Repeat: go, wait, come back, wait
            Keyframes := array:
                MakeStep(Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
                MakeStep(-Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
            Mover.SetKeyframes(Keyframes, loop_keyframed_movement_playback_mode{})
            Mover.Play()
        else:
            Print("keyframed_movement_component is missing")

    MakeStep(Move:vector3, Seconds:float):keyframed_movement_delta =
        # Scale is the amount added, so use 0
        Delta := transform:
            Translation := Move
            Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}
        keyframed_movement_delta{Transform := Delta, Duration := Seconds}
```

### How it flows
1. Get the `keyframed_movement_component` on the same entity.
2. Build four relative keyframes: go, wait, return, wait.
3. Pass them to `SetKeyframes` with a looping mode and call `Play()`.

The whole motion is handed over up front and `keyframed_movement_component` does the moving. This component only assembles the settings, so it holds no per-frame position math and no timers.

### Explanation
#### Report a missing mover in else
```verse
# fragment
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
```
`GetComponent` fails when the component is not there. Forgetting to add it is an easy placement mistake, so the `else` prints instead of ending silently. Because the failing case has something to do, this is an `if` with an `else`.

`SetKeyframes` and `Play` are called in the body, not listed in the condition. A function with no effect specifier cannot be rolled back, so it may not be called in a failure context ([SetKeyframes](../../verse-api/Verse/keyframed_movement_component/SetKeyframes.md)).

#### List movements, not destinations
```verse
# fragment
                MakeStep(Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
                MakeStep(-Offset, MoveSeconds)
                MakeStep(vector3{}, WaitSeconds)
```
A `keyframed_movement_delta` says how much to change from the previous position. No world coordinates appear, so the same code works wherever the entity is placed. The return is `-Offset`, and the four steps add up to zero, so repeating them is built to come back to the start.

No `Sleep` is needed for the pauses: a keyframe with zero movement is the pause. Motion and waiting live in one array, so they cannot drift apart.

#### Write zero for Scale
```verse
# fragment
        Delta := transform:
            Translation := Move
            Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}
```
`Scale` in a delta is the amount added. The default `Scale` of `transform{}` is 1, so leaving it out asks for extra size on every segment (section 6 of [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md)). `MakeStep` exists so that you cannot forget it in one of four places.

#### Passing the path does not start it
`SetKeyframes` only sets the path; nothing moves until `Play()`. It also takes the current position as the new base. Calling it again during playback would make the platform travel from wherever it happened to be, so it is called once, at the start of `OnSimulate`.

#### Choosing between loop and pingpong
This sample pauses at both ends, so it lists the return and the waits itself and uses `loop_keyframed_movement_playback_mode`. If it only has to go and come back, `pingpong_keyframed_movement_playback_mode` with the single outbound keyframe is enough. Listing the steps yourself suits different times each way or a route through three places.

### How to place it

1. Place the platform entity and add a mesh_component.
2. Add `keyframed_movement_component` and `moving_platform_component` to the same entity.
3. Set `Offset` to the direction and distance in cm (`Up` for a lift, `Forward` for a slider).
4. Adjust `MoveSeconds` and `WaitSeconds`.

### Variations

#### Go back and forth without waiting

With `pingpong_keyframed_movement_playback_mode`, one outbound keyframe also plays the return.

```verse
# fragment
Mover.SetKeyframes(array{MakeStep(Offset, MoveSeconds)}, pingpong_keyframed_movement_playback_mode{})
```

#### Offset the start per platform

Wait before `Play()`. Add an `@editable` `float` named `StartDelay`.

```verse
# fragment
Sleep(StartDelay)
Mover.Play()
```

#### Stop partway

`Pause()` stops and `Play()` resumes from there. `Stop()` also leaves the platform where it is (checked once in game on v44.00), but where the next `Play()` starts from has not been checked. Use `Pause()` to keep the range.

```verse
# fragment
Mover.Pause()
```

## Anti-patterns

- A standing player was carried along on a one-way 600 cm move (v44.10, one player. [DeviceReplacement](../04_Gameplay_Platform/DeviceReplacement.md)). Repeated round trips and two or more riders have not been confirmed.
- See also [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md) for platforms with collision.

Verification: the sample is type-checked on v44.10. Behavior in UEFN and the fragments are unverified.

## Related
[keyframed_movement_component](../../verse-api/Verse/keyframed_movement_component/README.md) / [SceneGraphApiConstraints](../02_SceneGraphDesign/SceneGraphApiConstraints.md) / [FallReset](FallReset.md)
