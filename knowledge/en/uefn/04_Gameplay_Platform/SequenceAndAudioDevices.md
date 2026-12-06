# Playback targets of sequence, audio and player-reference devices

> Summary: Pitfalls and workarounds when playing a Cinematic Sequence Device / Audio Player Device / Player Reference Device "for only some players" or "including late joiners". Used for sequences, area BGM and dance sync.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Calling `Play(Agent)` for several people on one sequence device with Visibility = Instigator Only plays for only some of them.
- `Play()` with no target works only with the Everyone setting.
- `Register(Player)` on an Audio Player only "adds to the targets of the next start" and is not reflected in a `Play()` that is already running. Enabling "replay on start" sends everyone's song back to the beginning.
- You cannot tell whether a `StoppedEvent` came from your own `Stop()` or from an external cause. With loop playback, no `StoppedEvent` arrives.
- A sequence that switches a Data Layer keeps its end state (ForceKeepState), so Stop alone does not restore it.

## Solution

### 1. Sound played per player: Instigator Only + Play(Player)
- Set the Audio Player to Instigator Only and play it per player with `Play(Player)` / `Stop(Player)`. Accept that the song position drifts between players.
- For shared sound effects, place one tagged Audio Player (instigator only) shared by all zones and call `Play(Agent)` for each participant. Do not add an `@editable` per zone. Do the lookup in a spawn so it does not delay startup, and if it is not found, only log it and do not stop the feature.

### 2. A sequence for several people: a "pool" or "team playback"
- For an Instigator Only sequence, line up as many devices as the maximum headcount as a pool and assign one per person.
- For a song played to a group, use Instigator's Team playback and move the participants into a dedicated team (→ [TeamsAsIsolationZones](TeamsAsIsolationZones.md)). Call `Play(Agent)` starting from one participant, and on every entry or exit do "Stop, then Play starting from one participant, then sync with `SetPlaybackTime` to the `GetPlaybackTime` of the presentation-side sequence".

### 3. Tell your own Stop from an external Stop with a time window
- Put your own stopping in one function, record the Stop time (`GetSimulationElapsedTime()`), and ignore a `StoppedEvent` that arrives within 0.5 seconds as self-caused.
- Do not use loop playback for a sequence whose end you need to detect.

#### Ignore your own stop
Use this when you only want to handle stops caused by something else. A complete sample (type-checked, v44.00).

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_stop_component<public> := class<final_super>(component):
    @editable var Sequence<public>:?cinematic_sequence_device = false

    var LastSelfStop:float = -100.0
    var StoppedSubscription:?cancelable = false

    # Who calls it: OnSimulate subscribes to StoppedEvent and keeps the cancelable
    OnSimulate<override>()<suspends>:void =
        if (Device := Sequence?):
            set StoppedSubscription = option{Device.StoppedEvent.Subscribe(OnStopped)}

    OnEndSimulation<override>():void =
        if (Subscription := StoppedSubscription?):
            Subscription.Cancel()
        set StoppedSubscription = false
        (super:)OnEndSimulation()

    # Always stop through here, and record the stop time
    StopSelf():void =
        if (Device := Sequence?):
            set LastSelfStop = GetSimulationElapsedTime()
            Device.Stop()

    # Ignore a StoppedEvent that arrives within 0.5 s as caused by our own Stop()
    OnStopped():void =
        if (GetSimulationElapsedTime() - LastSelfStop < 0.5):
            return
        HandleExternalStop()

    HandleExternalStop():void =
        Print("Stopped by something else")
```

#### Wait for a non-looping sequence to end
Use this when you only play it and wait for the end (no need to tell your own stop apart). A complete sample (type-checked, v44.00).

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_wait_component<public> := class<final_super>(component):
    # A sequence that is not set to loop (a looping one never sends StoppedEvent)
    @editable var Sequence<public>:?cinematic_sequence_device = false

    # Who calls it: OnSimulate plays it and waits here until it ends
    OnSimulate<override>()<suspends>:void =
        if (Device := Sequence?):
            # Play() with no target works only when the sequence device's Visibility is Everyone
            Device.Play()
            Device.StoppedEvent.Await()
            OnSequenceFinished()

    OnSequenceFinished():void =
        Print("Sequence finished")
```

### 4. Switch a Data Layer with two sequences, one for loading and one for Unload
- Verse handles only the sequence's Play/Stop, and the Data Layer state is set on the sequence's Data Layer Track (avoids duplicated responsibility).
- To remove it, prepare a separate sequence that sets it to Unloaded and Play it. Give the load and Unload sequences the same location tag and distinguish them with role tags (→ [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)).

### 5. Binding a Player Reference Device to a mannequin
- If you bind directly to the mannequin's name (`Creative_Mannequin_C_N`) in the sequence, the number in the name changes each time the editor is opened, and the order may differ on the server, so only one person can dance or no one can.
- The correct form is "target = player reference device / kind = Creative_Mannequin_C" (the form made by dragging in UEFN). Creating it with Python's `add_possessable` gives a different form.
- If it is known to work elsewhere, do not conclude "impossible, an engine bug"; compare the asset contents.
- Copying the look with `player_reference_device.Register(P)`, hiding the original with `Hide()` and making it follow with `MoveTo(pos, rot, 0.1)` gives a "double" effect (correct Z while crouching).

### 6. Get the sequence length with `GetSequenceLength()` (Partially verified (v43.00, live session))
- `cinematic_sequence_device.GetSequenceLength()` returns the sequence length in seconds. The value is the same before and during playback (3.5 for a 3.5-second sequence).
- To wait for the end of a presentation, you do not need to hold the length in an `@editable` or a constant. Even when no `StoppedEvent` arrives with loop playback, you can delimit with `Sleep(Sequence.GetSequenceLength())`.
- Unverified as of v43.00: whether the bug where VFX inside a sequence do not play has been fixed.

### 7. Late joiners and per-person playback: "one main device for everyone plus several instigator-only devices for sound only" (Unverified: up to the build; not observed in a live session)
- The end state (KeepState) of an already finished sequence is not restored for late joiners. Assign one instigator-only device per person and call `GoToEndAndStop(Player)` right after `Play(Player)` to show the final state. Collect as many as the headcount (up to 16) as a pool by tag, and return them at leave and round boundaries.
- When playing a song per person, the team-change method (moving viewers into a team and setting visibility to "the instigator's team") is suspected of causing the song to stutter-loop, because the sequence position does not reach the screen of a player who left the team. A better form is to assign one instigator-only sound-only device to each person who starts watching, align it to the main sequence's seconds with `Play(Player)` then `SetPlaybackTime`, and when stopping, finish with `GoToEndAndStop(Player)` and return the device. Switch the resync method (replaying by frame, by time, etc.) at a fixed interval and choose by comparing recordings by ear.
- Make a table of the sequence's completion behavior (`KEEP_STATE` / `RESTORE_STATE` / `FORCE_*`) for each track and check it.

### 8. Pitfalls in team playback and the order of leaving (Partially verified (v43.12, live-session log))
- If you send the stop for a device that "plays only to the instigator's team" (camera, song) after moving the player to another team, the player is already out of the target and it does not stop. Send the leave notification first and then move (→ [PlayerLeaveCleanup](PlayerLeaveCleanup.md), item 6).
- "A camera played by a separate sequence device drifts a few frames from the main one" belongs to [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md).

### 9. "Refusing to update an unobservable sequence" keeps appearing after the sequence ends (Unverified: investigation only; not fixed)
- The client log line `LogMovieScene: Refusing to update an unobservable sequence!` keeps appearing in large numbers every frame after a sequence ends (it grew each time the sequence was repeated). Just before it, "Found 1 duplicate object(s) while resolving binding" appears.
- Things that were not the cause: stopping the camera, the order of stopping the song, the late-join door sequence, the test scaffolding. The remaining candidates are "a sequence set to play to everyone and keep its state after finishing" and the possibility that stopping logic was dropped at the end of the sequence when bindings were moved to Verse.
- Practice: after a session, grep the client log for frequent errors. Separate and ignore editor-side errors (debug UI, season-related).

### 10. Additional audio notes (Partially verified (v43.00–v43.12, live session). For mix details see [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md))
- **`SetPresentableToPlayers` affects only visuals (meshes, VFX) and does not silence the sound of a `sound_component`**. Setting volume to 0 with a Control Bus also did not work on a duplicated mix. What worked reliably was not playing sounds from Verse during the presentation, and placing during the presentation a duplicate with the sound that Niagara plays internally turned off (the swap of the placed prefab is held in settings).
- **A zone-wide mixer can silence a song from a sequence with no sound class set.** The mixer had set the weapon, gadget and explosion groups to 0, and a song with no sound class fell into one of them and was silenced. The song was heard only at the moment the game ended because the mixer was removed first. It was resolved by widening the entry that stops a place's sound in the zone into an entry that stops "the song and the mixer" (not re-checked after the fix).
- An example from our own implementation (not an Epic API): if your own mixer re-apply routine also calls the activation 0.2 seconds later on the side that was unregistered, then on entering zone B the zone A side can be re-applied after the zone B side. If the mix applies globally, the later one wins, which is a candidate cause of zone B's bus settings not taking effect in a live session (Unverified).
- At the moment of moving between zones, the song rose by about 3.5 dB (about 1.5 times) for a few seconds. The log showed neither Verse sound operations nor mixer add/remove at the move; it was a stretch where position rewriting, stasis, camera restore and world loading overlapped. Cutting the stasis hold time roughly in half brought recordings with and without the camera within ±0.4–0.6 dB when compared in 0.1-second steps (also good by ear). The measurement method is to take two recordings of the same song and difference their waveforms in 0.1-second steps. The cause (sound during stasis) has not been identified (Unverified).

## Anti-patterns
- Reusing one Instigator Only sequence for everyone.
- Moving the leaving player to another team and then sending the team-addressed stop.
- Calling Register on an Audio Player that is already playing and expecting sound.
- Expecting the Data Layer to return with Stop alone.

## Related
- [TeamsAsIsolationZones](TeamsAsIsolationZones.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
