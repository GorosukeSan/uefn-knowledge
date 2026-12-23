# Why sequencer cutscenes break in a session

> Summary: A collection of causes for "correct in the editor, broken in a session" when you build a long cutscene in the Sequencer (Level Sequence) and play it with a sequence device. Covers how tracks end, spatial loading, standard prefab visibility, and cleanup of objects the sequence shows and hides.
> Applies to: UEFN v43.12

## Problem / Background
- The client builds the picture from the playback position sent by the server and the keys in the sequence. On late joins, mid-way stops, part boundaries and outside spatially loaded areas, keys are not passed or are passed late.
- Editor playback and a session are different things (Gameplay Events, Character Device animation, visibility tracks and so on behave differently).

## Solution

### 1. Tabulate and check how tracks end (RESTORE_STATE / KEEP_STATE / FORCE_*)
- With the default "restore", the original state shows for an instant at the section boundary. Examples: a PP BlendWeight returns to 0 at the end of the section and the darkness vanishes for one frame; a multiply opacity returns and leftover particles show for an instant; a color change vanishes abruptly at the end; objects from the previous section show during the few frames where sections overlap.
- Rules:
  - (a) Make the last value of a section the same as the start of the next section.
  - (b) Use KEEP_STATE for state you do not want restored.
  - (c) For tracks designed to restore, make the value after restoring equal to the first frame of the next track.
- A part section inside a parent sequence is "keep state", so it stays shown even in another part. Tabulate the completion behavior for every track.
- Objects that the sequence shows and hides may not return with `Stop()` alone. Stop them one player at a time, or use `ForceRestoreState`. Do not rely only on the sequence's hide key (a mid-way stop or leave never reaches the key); **also hide from Verse at the end**.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Stop and hide together when the cutscene ends
cutscene_cleanup_device := class(creative_device):
    @editable
    Sequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    ShownProps:[]creative_prop = array{}

    @editable
    EndTrigger:trigger_device = trigger_device{}

    OnBegin<override>()<suspends>:void =
        EndSubscription := EndTrigger.TriggeredEvent.Subscribe(OnEndRequested)
        defer:
            EndSubscription.Cancel()
        Sleep(Inf)

    OnEndRequested(MaybeAgent:?agent):void =
        Sequence.Stop()
        # Stopping midway never reaches the hide keys, so hide from Verse too
        for (Prop : ShownProps):
            Prop.Hide()
```

This is section 1's "hide from Verse at the end too" as code. A trigger gives the end signal, then `Stop()` is followed by `Hide()` on each prop. To play it again, call `Show()` on the side that starts it. If the device is not set to *Everyone*, call `Stop(Agent)` per player.

### 2. Spatially loaded actors
- Check `Is Spatially Loaded` on the actor when you see these symptoms: objects from the last playback remain on the second one; for only 1 to 2 frames right after moving to another zone, an object with a default of shown is visible; the effect does not appear for particular people; "restore" does not reach and an object remains. An actor with it on is not loaded on the device while you are not nearby.
- Countermeasures: (1) always load objects the cutscene shows and hides (`is_spatially_loaded=False`), (2) set the level default to "hidden in game", (3) make a sequence in which the first frame of the next part equals the last value of the previous part.
- Turning off spatial loading does not always fix what remains on the second playback. After changing the setting, check in a session whether it is fixed. If the load settings of parent and child disagree, validation fails.
- Turn off `Is Spatially Loaded` for objects referenced from Verse.

### 3. Standard prefabs (rocks, cliffs, building props) ignore sequence visibility and materials -> Prop Manipulator
- For standard building props (Static), neither the Visibility track nor an `overrideMaterials` swap works during a session (they change only in the editor). To hide and show them, use the Prop Manipulator device's Hide Props / Show Props.
- Do not use zone mode (`AffectAllObjectsInAZone`), because other props in the range also disappear; register them explicitly under "additional props to manipulate".
- Operational traps: (a) Gameplay Events keys on a sequence cannot be keyed by MCP or Python (key them by hand). (b) If you start midway while debugging, the Hide key is never passed and the prop stays shown -> do not rely on keys; look at the playback position every 0.5 seconds and instruct "Hide if playing and time > threshold, otherwise Show", and re-instruct on state change and every 5 seconds. (c) A trigger placed on the path of a moving object is touched by the player and sounds -> place it underground and set it not to sound on touch.
- Even for your own placed objects that are not standard prefabs, there are cases where a visibility track works in the editor but not in a session (a visibility key on a binding directly under the sequence; keys inside a subsequence did work in a session). Make **confirmation in a session part of the definition of done** for visibility switching.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Show and hide standard props by the time since playback started
sequence_prop_visibility_device := class(creative_device):
    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Sequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    Manipulator:prop_manipulator_device = prop_manipulator_device{}

    # Hide this many seconds after playback starts
    @editable
    HideAfterSeconds:float = 10.0

    # Length of the sequence, as shown in Sequencer
    @editable
    SequenceSeconds:float = 30.0

    PollSeconds:float = 0.5
    ResendSeconds:float = 5.0

    # When playback started; false when not playing
    var StartedAt:?float = false
    var Hidden:logic = false

    OnBegin<override>()<suspends>:void =
        StartSubscription := StartTrigger.TriggeredEvent.Subscribe(OnStartRequested)
        StopSubscription := Sequence.StoppedEvent.Subscribe(OnStopped)
        defer:
            StartSubscription.Cancel()
            StopSubscription.Cancel()
        var SinceSent:float = ResendSeconds
        loop:
            WantsHidden := ShouldHide()
            # Send the instruction on change, and again at a fixed interval
            if (WantsHidden <> Hidden or SinceSent >= ResendSeconds):
                Apply(WantsHidden)
                set SinceSent = 0.0
            Sleep(PollSeconds)
            set SinceSent += PollSeconds

    OnStartRequested(MaybeAgent:?agent):void =
        # Ignore the signal while playing, so the clock does not restart alone
        if (not IsPlaying[]):
            set StartedAt = option{GetSimulationElapsedTime()}
            Sequence.Play()

    OnStopped():void =
        set StartedAt = false

    # Measured with our own clock, not read from the sequence
    GetElapsed()<transacts><decides>:float =
        GetSimulationElapsedTime() - StartedAt?

    IsPlaying()<transacts><decides>:void =
        GetElapsed[] < SequenceSeconds

    ShouldHide()<transacts>:logic =
        if (IsPlaying[], GetElapsed[] > HideAfterSeconds):
            true
        else:
            false

    Apply(WantsHidden:logic):void =
        set Hidden = WantsHidden
        if (WantsHidden?):
            Manipulator.HideProps()
        else:
            Manipulator.ShowProps()
```

This checks the elapsed time every 0.5 seconds and instructs the Prop Manipulator. It resends every 5 seconds as well as on change, so one missed instruction can be recovered.

It does not read the position with `GetPlaybackTime()`, because a v44.00 session recorded `NaN` from it (the length was also 0 at the time; see [GetPlaybackTime](../../verse-api/Fortnite/cinematic_sequence_device/GetPlaybackTime.md)). Instead it measures from the moment this device calls `Play()`. Start the sequence from this device, and set the sequence device to *Everyone*, no looping, normal speed. It does not suit setups that start playback partway through.

### 4. Gameplay Event (event channel) keys
- Key times cannot be read or moved from Python. Read them from the name table of the `.uasset` and the EventChannel time (800 ticks = 1 frame).
- They do not fire in editor playback (nor does shaking via Camera Shake Source). As a result, a Disable keyed outside a section does not fire and some ranges stay enabled. For a range with "pin players inside range" true, it traps them; with false, they leak out and keep being flung upward.
- Deciding the progress stage by the **count** of cues is off by one (some parts have no cue, and a cue of the same name fires in two places). Refer to each stage's start trigger by name and only move forward.
- The Cut end's Can Blend (smoothly returning to the player camera) and the choice of "which value" on a Niagara value track could not be touched from Python either in v43.12. List them from the start in your ledger as "work to ask a human to do".

### 5. Positions and Niagara values written every frame from Verse become steps. Keep smoothness on the client side
- Values that Verse on the server writes every frame reach each client only at the network interval. Avoid moving an object from a sequence to Verse and writing its position every frame. Leave position movement to the Sequencer (interpolated on each client) and keep Verse to discrete operations such as turning visibility on and off.
- A visibility toggle of only a few frames, or a very short scale change, may not reach the screen.
- Niagara User values behave the same (7 in [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)).

### 6. A trigger with "triggered by player" on also fires outside the sequence
- If a trigger that shows and hides objects on a signal from the sequence is placed on a floor where players walk, stepping on it also fires it, because "triggered by player / by vehicle / by water" are on by default. This causes objects that should be hidden to appear again. For a trigger driven only by sequence signals, turn off the three triggers (the sequence's signals still work).
- A mechanism that shows a parent "only while its children are shown" can also disagree with the "restore" at the end of a sequence track, leaving only the parent visible.

## Anti-patterns
- Leaving how tracks end at the default and not looking at the boundary values.
- Telling someone "it disappears in a session too" because it disappeared in the editor.
- Turning off spatial loading as a universal fix without verifying.
- Trying to make smooth motion by writing positions every frame.

## Related
- [PostProcessAndScreenEffects](PostProcessAndScreenEffects.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
