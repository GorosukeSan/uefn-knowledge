# Character Animation Playback (play_animation_controller)

> Summary: Pitfalls when playing animations (poses, dances, stances) on a character from Verse. `?PlayCount := -1.0` (infinite) gives `play_animation_state.Error` right after starting. `play_animation_instance` has (as of v44.00) no pause and no way to queue the next animation. `Stop()` alone can leave the pose behind. Playing in the same frame as stasis (`PutInStasis`) is interrupted immediately.
> Applies to: UEFN v43.00 | Confidence: Partially verified (live-session / build records; versions are noted per item)

## Problem / Background
- `Play(..., ?PlayCount := -1.0)` (infinite) gives `play_animation_state.Error` right after starting.
- As of v44.00, `play_animation_instance` has neither pause nor a way to queue the next animation.
- `Stop()` alone can leave the pose behind.
- Playing in the same frame as stasis (`PutInStasis`) is Interrupted immediately.

## Solution

### 1. Do not use an infinite loop; use a large finite count
- Use a finite `PlayCount` such as 1000.0–10000.0 and call `Stop()` when no longer needed.
- There was a case where code with -1 as the default happened to work because the level overrode it. Make the default finite too.

### 1b. Get the `Controller` on the calling side
- The `play_animation_controller` that the samples below take as an argument is obtained with `fort_character.GetPlayAnimationController[]` (`<decides>`). It fails when there is no character (for example while respawning), so use it as an `if` condition and play only when you got one.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# Where it goes: a class held by your own device or component
# Caller: call StartFor(Player, Anim) from start-up code or an input handler. You can also split it so the obtained Controller is passed to PlayFor in section 2 onward
animation_starter := class:
    var Playing:[player]play_animation_instance = map{}

    StartFor(Player:player, Anim:animation_sequence):void =
        if (Fort := Player.GetFortCharacter[], Controller := Fort.GetPlayAnimationController[]):
            if (Old := Playing[Player]):
                Old.Stop()
            Instance := Controller.Play(Anim, ?PlayCount := 1000.0)
            if (set Playing[Player] = Instance) {}
```

### 2. Stop the old instance before playing, and manage instances in a per-player map
- If you do not Stop the existing instance before playing a new one, you have no way to stop the old instance after it is overwritten.

```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# A var cannot be placed at module level, so keep it in a class.
# Caller: call PlayFor(Player, Controller, Anim) from start-up code or an input handler
animation_player := class:
    var Playing:[player]play_animation_instance = map{}

    PlayFor(Player:player, Controller:play_animation_controller, Anim:animation_sequence):void =
        if (Old := Playing[Player]):
            Old.Stop()
        Instance := Controller.Play(Anim, ?PlayCount := 1000.0)
        if (set Playing[Player] = Instance) {}
```
(type-checked, v44.00)

### 3. If Stop leaves the pose, flush it with a "fast single play"
- Playing the same animation once with `?PlayRate := 60.0` and `?BlendInTime := 0.0` and letting it end naturally returns to the normal pose.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# Where it lives: a class held by your own device or component.
# Caller: call FlushPose(Controller, Anim) after Stop() when the pose remains.
pose_flusher := class:
    # Plays the same animation once at high speed with no blend, so it ends naturally and the normal pose returns.
    FlushPose(Controller:play_animation_controller, Anim:animation_sequence):void =
        Controller.Play(Anim, ?PlayRate := 60.0, ?BlendInTime := 0.0)
```

### 4. State checks
- `GetState()` right after starting can return Interrupted. Use it only to determine whether it is Error.

### 5. Pause as an "ultra-slow loop"
- There is no pause API (as of v44.00). To hold a pose, loop with `PlayRate = 0.001`.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# Where it lives: a class held by your own device or component.
# Caller: call HoldPose(Controller, Anim) when you want the pose to stay; call Stop() on the returned instance to release it.
pose_holder := class:
    # There is no pause API, so hold the pose with an ultra-slow finite loop.
    HoldPose(Controller:play_animation_controller, Anim:animation_sequence):play_animation_instance =
        Controller.Play(Anim, ?PlayRate := 0.001, ?PlayCount := 1000.0)
```

### 6. Seam flicker: concatenate into one clip and overlay early
- If you detect the end and then play the next one, the bare pose shows for a moment. Concatenate two clips into one, and from the elapsed time overlay the looping side with no blend "a little before it ends".

### 7. Upper-body layer caveat
- An upper-body-layer animation goes out of step with the lower body when the character stops and turns. Use a full-body layer while standing still.

### 8. Order with stasis
- Playing in the same frame as `PutInStasis` gives Interrupted. Wait for the pose-start delay before playing.
- Conversely, on the side that completes the show, "wait one frame, then stasis" to order it with other components' cleanup.

### 9. Syncing everyone's dance in a plaza (Unverified: design stage)
- If the start position of `play_animation_controller.Play(Anim, StartPositionSeconds := Start)` is borrowed from another sequence's playback time, the reference vanishes the moment the sequence ends.
- Record `GetSimulationElapsedTime()` at the start of a section, and use (now − recorded) modulo the "length of one cycle" as the start position. Keep the cycle length per section (if the animation length and one cycle differ, they drift apart little by little). A fixed anchor second does not work for layouts with different sections.
- When a global resync (cueing the main sequence) happens, re-align the dancers. Keep the clock (section start time) on the manager side and the dancing on the feature side.

### 10. If Play returns Error right after, retry without blend and log the failure reason (Partially verified (v43.10, live-session logs))
- A `Play` with a blend setting can return Error (`PlayCount = -1` is also Error). Check the result right after `Play`, retry without blend on error, and log the state. Do not build it so the failure reason is not logged.
- A custom playback part made for single playback gave Error in a live session with the default `PlayCount` of -1. Pass a positive value (such as 1000) for `PlayCount`.
- An upper-body layer is "upper body only while the character is moving", and is expected not to work while sitting and being carried; bake the arms into the running animation (Unverified).
(type-checked, v44.00)
```verse
using { /Fortnite.com/Animation/PlayAnimation }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

# Where it lives: a class held by your own device or component.
# Caller: call PlayFor(Player, Controller, Anim) from a start handler or an input handler.
checked_animation_player := class:
    var Playing:[player]play_animation_instance = map{}

    PlayFor(Player:player, Controller:play_animation_controller, Anim:animation_sequence):void =
        if (Old := Playing[Player]):
            Old.Stop()
        Instance := PlayChecked(Controller, Anim)
        if (set Playing[Player] = Instance) {}

    # Look at the result right after Play. If it is Error, retry without blend and log it.
    PlayChecked(Controller:play_animation_controller, Anim:animation_sequence):play_animation_instance =
        First := Controller.Play(Anim, ?PlayCount := 1000.0, ?BlendInTime := 0.2)
        if (First.GetState() = play_animation_state.Error):
            Print("Play returned Error with a blend. Retrying without blend.")
            Second := Controller.Play(Anim, ?PlayCount := 1000.0, ?BlendInTime := 0.0)
            if (Second.GetState() = play_animation_state.Error):
                Print("The retry without blend also returned Error.")
            return Second
        First
```

- For the formula that starts a dance synchronized to the main sequence (using the main sequence's playback seconds as the reference), see [SequencerSessionBehavior](SequencerSessionBehavior.md).

## Anti-patterns
- `?PlayCount := -1.0`.
- Layering plays without keeping the instance.
- Treating an Interrupted right after starting as failure and retrying.

## Related
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
