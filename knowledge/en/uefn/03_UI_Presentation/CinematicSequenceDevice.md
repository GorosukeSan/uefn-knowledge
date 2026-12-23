# Cinematic Sequence Device (Playback Target, Late-Joiner Sync, Per-Player Playback)

> Summary: Rules and traps of `cinematic_sequence_device` when playing shows, cameras, lighting, sound and Data Layers: who it plays for, how to sync late joiners, and whether to show different states per player. `Play()` with no argument works only when Visibility is Everyone. `StoppedEvent` has no argument and does not fire for looping playback. With `ForceKeepState`, the Data Layer remains even after Stop.
> Applies to: UEFN v43.00 | Confidence: Partially verified (live-session / build records; versions are noted per item)

## Problem / Background
- `Play()` with no argument works only when Visibility is Everyone.
- `StoppedEvent` has no argument, so you cannot tell which device / whose playback stopped. With a looping setting, `StoppedEvent` itself never fires.
- With `finishCompletionStateOverride = ForceKeepState`, the Data Layer stays Activated even after Stop.

## Solution

### 1. Specifying the playback target
- Visibility = InstigatorOnly and `Play(Agent)` → camera and picture switch for that person only.
- Visibility = InstigatingTeam and `Play(Agent)` with one member of the team → sound and picture for that team only.
- `Play()` with no argument works only with the Everyone setting.

### 2. Syncing late joiners
- For progress aligned to real time, compute the elapsed seconds, then `Play()` → `SetPlaybackTime(elapsed seconds)`. Add a guard such as not playing for everyone if the start is past an allowed time (choose it for your use case). The sample for joining late players follows section 3.
- To resync, `Stop` once and replay, or "record the position → `GoToEndAndStop` → `Play` → `SetPlaybackFrame`".
- For a player who joined after the start, assign one device from the per-player pool (3 below) and align it to the elapsed seconds.
- Prepare a with-sound and a without-sound sequence and switch while carrying over the position with `GetPlaybackTime`; this works as a mute switch.

### 3. Per-player playback with a device pool
- Line up as many devices (Affect = Instigator) referencing the same sequence as there are players, lend them out from a pool of free indices with `Play(Player)` / `Stop(Player)`, and return them on leave. Returning in `defer` avoids missing one.
- **Mixing up `StoppedEvent`**: if you receive the argument-less `StoppedEvent` in one handler and release "the first in-use one found", you release someone else's. Wait per device (or provide handlers that wrap an index).

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

sequence_pool := class:
    Devices:[]cinematic_sequence_device
    var Free:[]int = array{}

    PlayFor(Player:player)<suspends>:void =
        if (Index := Free[0], Device := Devices[Index]):
            # Take the slot outside the condition (a failed condition would roll back a set).
            set Free = for (Item : Free, Item <> Index) { Item }
            defer:
                Device.Stop(Player)
                set Free += array{Index}
            Device.Play(Player)
            Device.StoppedEvent.Await()     # Waiting per device, so no mix-up between players

# Where it lives: a device placed once in the level. Assigns one device from the pool to the player who pressed the button and plays it
pool_user_device<public> := class(creative_device):
    @editable
    Sequences:[]cinematic_sequence_device = array{}
    @editable
    Button:button_device = button_device{}
    var Pool:?sequence_pool = false

    OnBegin<override>()<suspends>:void =
        set Pool = option{sequence_pool{Devices := Sequences, Free := for (I := 0..Sequences.Length - 1) { I }}}
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent], P := Pool?):
            spawn{P.PlayFor(Player)}
```
(type-checked, v44.00)

### Continuing section 3: join late players at the elapsed seconds
Assign one device from the per-player pool, and after `Play(Player)` align the position with `SetPlaybackTime(elapsed seconds)`.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# Where it lives: a device placed once in the level. Joins a late player into the running sequence at the elapsed time.
# PlayerSequences are per-player devices (Affect = Instigator) that reference the same sequence.
late_join_sync_device<public> := class(creative_device):
    @editable
    PlayerSequences:[]cinematic_sequence_device = array{}
    @editable
    MaxLateSeconds:float = 30.0
    var StartSeconds:float = 0.0
    var Free:[]int = array{}

    OnBegin<override>()<suspends>:void =
        set StartSeconds = GetSimulationElapsedTime()
        set Free = for (I := 0..PlayerSequences.Length - 1) { I }
        JoinSubscription := GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        defer:
            JoinSubscription.Cancel()
        Sleep(Inf)

    OnPlayerAdded(Player:player):void =
        spawn{JoinLate(Player)}

    JoinLate(Player:player)<suspends>:void =
        Elapsed := GetSimulationElapsedTime() - StartSeconds
        # Skip the whole-sequence playback if it started too long ago.
        if (Elapsed <= MaxLateSeconds, Index := Free[0], Device := PlayerSequences[Index]):
            set Free = for (Item : Free, Item <> Index) { Item }
            defer:
                Device.Stop(Player)
                set Free += array{Index}
            Device.Play(Player)
            Device.SetPlaybackTime(Elapsed)
            Device.StoppedEvent.Await()
```

### 4. Distinguish notifications from your own Stop
- Put your stop handling in one function and ignore a `StoppedEvent` that arrives within a short grace period right after it.

### 5. Bake states per frame into one sequence and fix them with Pause
- Bake per-zone lighting and similar into different frames of one sequence; when a player enters a zone, `Pause(Agent)` → `SetPlaybackFrame(Frame)` applies it to that person only.
- On assignment, `Stop()` and then `Play(Player)` to reset the previous player's state.
- Restore the default on respawn (`player_spawner_device.SpawnedEvent`). When zone boundaries overlap, handle Exit "only when it matches the current zone index".
- In a test session players already exist at start, so initialize manually with `GetPlayers()`.

### 6. Data Layers
- Set Desired State and Preroll on the sequence's Data Layer track. Verse only does "Play when the first person enters, Stop when the last person leaves" (Unverified: build only).
- To remove a Data Layer left by `ForceKeepState`, prepare a separate sequence with `desiredState = Unloaded` and Play it.

### 7. End of a camera cut
- A CineCamera sequence returns to the normal camera after the end frame. To hold the camera, extend the last cut.

### 8. Driving a player-reference device's mannequin with a sequence
- The mannequin (`Creative_Mannequin_C_<N>`) is rebuilt every time the editor opens and its number changes (the order may also differ on the server). Binding directly to the mannequin's name means only one person moves, or nobody does.
- The correct binding is "target = player-reference device / type = `Creative_Mannequin_C`" (the form made by dragging in UEFN). Adding a mannequin or device with Python's `add_possessable` produces a different form.
- Do not assume "impossible because of an Epic bug"; compare with the binding of another project that works.

### 9. Order when moving people into a default-Unloaded Data Layer, and mid-game leaving (Partially verified (v43.10, live session))
- With a zone in a default-Unloaded Data Layer, doing "move to the start point → load" at start made players fall while the server still had no floor collision.
- **Start loading first (a per-player sequence device, target instigator only, keep state), wait until loading finishes, then move.** To check it loaded, teleport high above and take a screenshot (if not loaded, you fall through the floor).
- Even with "visibility = instigator only", the process that removed the Data Layer from the screen of someone who left mid-game also took effect for the remaining people and made them fall. Loading individually and removing for everyone together at the end of the feature kept the remaining people in place (it is acceptable that the contents remain on the screen of someone who left until the end).
- Handle the Verse fix and the level's Data Layer setting as a pair. If you roll back only the Verse and keep the Data Layer setting, players fall in production.

### 10. The sequence field cannot be written with `SetClassicDeviceOption`: use ObjectToolset (Partially verified (v43.12, editor))
- Specifying the sequence field with `SetClassicDeviceOption` is rejected as "not an allowed value (Allowed values empty)" (the same even if you change the refPath format). Writing the `Sequence` property directly with `EditorToolset.ObjectToolset.SetProperties` (refPath) works, and reads back the same value as an existing device. Other settings such as visibility and completion state can be written with ClassicDeviceOption.

```text
SetProperties(instance=<device>, values='{"Sequence":{"refPath":"/Game/<folder>/LS_X.LS_X"}}')
```
- Writing a device array through MCP tends to fail on Sequence-type properties.

### 11. Building late-joiner / per-person playback (Unverified: build only)
- The end state (KeepState) of an already finished sequence is not restored for late joiners. Assign one instigator-only device per person and call `GoToEndAndStop(Player)` right after `Play(Player)` to show the final state. Collect the devices by tag as a pool for the player count and return them on leave or at round boundaries.
- To match music per person, the team-change approach (move the viewer to a team and set visibility to "instigator's team") is suspected to leave the sequence position from reaching the screen of someone who left the team, making the music loop choppily (Unverified). It is better to rebuild it as "one animation device for everyone + several sound-only Instigator Only devices": assign one sound-only device to a person who starts watching, align it to the main seconds with `Play(Player)` → `SetPlaybackTime`, and when stopping, end with `GoToEndAndStop(Player)` and return the device.
- A verification procedure is available: switch the resync method (`restart_at_frame` / `set_frame` / `set_time` and so on) at fixed intervals and compare by listening to a recording.

### 12. `GetSequenceLength()` (added in v43.00) and known reports about the Data Layer track
- `cinematic_sequence_device.GetSequenceLength()` was added in 43.00. When adding Data Layer loading to the loading-screen length, add the loading sequence's length to the loading-screen length. The device is Instigator only (only the target's screen loads), `FinishCompletionStateOverride = ForceKeepState`. Assign a free device per person and free it when the length has passed. When a player leaves, unload the Data Layer only after the result screen is finished (Unverified: design only).
- A character device cannot be put into a Data Layer (seen in v43). An asset put in a Data Layer whose initial state is Unloaded does not appear in game unless something loads it.
- Public forum reports (Unverified: not confirmed ourselves): with the Data Layer track, "from the second activation on it shows for a few frames then disappears" (FORT-1167009, unfixed at the time of the report) and "Data Layers affect everyone, per server". The music restarting issue and the Instigator Only sequence not playing from the second round on were also unfixed at the time of the reports, and no reliable workaround has been reported.
- Some Fortnite character animations look frozen in the editor but move in a session (a difference between editor and session; [SequencerSessionBehavior](SequencerSessionBehavior.md)).

### 13. Run object motion as a shared sequence and switch the view per player with camera devices (Unverified: public information from 2025)
- Play the sequence that moves the objects for Everyone, and switch only the view with `AddTo(Player)` / `RemoveFrom(Player)` on a fixed point camera device.
- If the sequence still has a Camera Cuts track, the view is locked to the sequence camera. Delete the track before saving.

### 14. The camera of a playing sequence follows when you move its parent prop (Unverified: public information from 2023)
- With the sequence camera parented to a prop, moving that prop from Verse during playback moved the view with it. The motion was choppy.
- For follow or patrol cameras, consider Scene Graph cameras first ([SceneGraphCamera](SceneGraphCamera.md), sections 4 and 5).

## Anti-patterns
- Argument-less `Play()` on an InstigatorOnly device.
- Releasing pool entries in a shared argument-less `StoppedEvent` handler.
- Waiting for the end of a looping sequence with `StoppedEvent`.

## Related
- [SequencerSessionBehavior](SequencerSessionBehavior.md)
- [CameraDevices](CameraDevices.md)
- [CharacterAnimationPlayback](CharacterAnimationPlayback.md)
- [AnimationAndSequencerPython](AnimationAndSequencerPython.md)
