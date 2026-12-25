# Playback targets of sequence, audio and player-reference devices

> Summary: Pitfalls and workarounds when playing a Cinematic Sequence Device / Audio Player Device / Player Reference Device "for only some players" or "including late joiners". Used for sequences, area BGM and syncing character motion.
> Applies to: UEFN v43.00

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
- For a song played to a group, use Instigator's Team playback and move the participants into a dedicated team (→ [Using teams as places and isolation units](TeamsAsIsolationZones.md)). Call `Play(Agent)` starting from one participant, and on every entry or exit do "Stop, then Play starting from one participant, then sync with `SetPlaybackTime` to the `GetPlaybackTime` of the presentation-side sequence". `GetPlaybackTime` can return `NaN`, so check the value before passing it on (item 2 of [Cinematic Sequence Device](../03_UI_Presentation/CinematicSequenceDevice.md)).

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
    @editable
    var Sequence<public>:?cinematic_sequence_device = false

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
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

sequence_wait_component<public> := class<final_super>(component):
    # A sequence that is not set to loop (a looping one never sends StoppedEvent)
    @editable
    var Sequence<public>:?cinematic_sequence_device = false

    var RoundSubscription:?cancelable = false

    # Who calls it: OnSimulate subscribes to the round manager. Devices are not ready right as the game starts
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            Subscription := Manager.SubscribeRoundStarted(PlayAndWait)
            set RoundSubscription = option{Subscription}

    OnEndSimulation<override>():void =
        if (Subscription := RoundSubscription?):
            Subscription.Cancel()
        set RoundSubscription = false
        (super:)OnEndSimulation()

    # Round start: play it and wait here until it ends
    PlayAndWait()<suspends>:void =
        if (Device := Sequence?):
            # Play() with no target works only when the sequence device's Visibility is Everyone
            Device.Play()
            Device.StoppedEvent.Await()
            OnSequenceFinished()

    OnSequenceFinished():void =
        Print("Sequence finished")
```

If no sequence is assigned, or the device's Visibility is not Everyone, playback never starts and `Await()` does not return.

### 4. Switch a Data Layer with two sequences, one for loading and one for Unload
- Verse handles only the sequence's Play/Stop, and the Data Layer state is set on the sequence's Data Layer Track (avoids duplicated responsibility).
- To remove it, prepare a separate sequence that sets it to Unloaded and Play it. Give the load and Unload sequences the same location tag and distinguish them with role tags (→ [Referencing creative devices from Verse and managing placement](DeviceReferenceAndLookup.md)).

### 5. Binding a Player Reference Device to a mannequin
- If you bind directly to the mannequin's name (`Creative_Mannequin_C_N`) in the sequence, the number in the name changes each time the editor is opened, so only one person moves or no one does.
- The correct form is "target = player reference device / kind = Creative_Mannequin_C" (the form made by dragging in UEFN). Creating it with Python's `add_possessable` gives a different form.
- If it is known to work elsewhere, do not conclude "impossible, an engine bug"; compare the asset contents.
- Copying the look with `player_reference_device.Register(P)`, hiding the original with `Hide()` and making it follow with `MoveTo(pos, rot, 0.1)` gives a "double" effect (correct Z while crouching).

### 6. Get the sequence length with `GetSequenceLength()`
- `cinematic_sequence_device.GetSequenceLength()` returns the sequence length in seconds. The value is the same before and during playback (3.5 for a 3.5-second sequence). A device with no sequence assigned returns 0 (v44.00), so if the wait ends immediately, check the assignment.
- To wait for the end of a presentation, you do not need to hold the length in an `@editable` or a constant. Even when no `StoppedEvent` arrives with loop playback, you can delimit with `Sleep(Sequence.GetSequenceLength())`.

### 7. Pitfalls in team playback and the order of leaving
- If you send the stop for a device that "plays only to the instigator's team" (camera, song) after moving the player to another team, the player is already out of the target and it does not stop. Send the leave notification first and then move (→ [Cleanup when a player leaves or drops out midway](PlayerLeaveCleanup.md), item 6).
- "A camera played by a separate sequence device drifts a few frames from the main one" belongs to [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md).

## Anti-patterns
- Reusing one Instigator Only sequence for everyone.
- Moving the leaving player to another team and then sending the team-addressed stop.
- Calling Register on an Audio Player that is already playing and expecting sound.
- Expecting the Data Layer to return with Stop alone.

## Related
- [Using teams as places and isolation units](TeamsAsIsolationZones.md)
- [Cleanup when a player leaves or drops out midway](PlayerLeaveCleanup.md)
- [Referencing creative devices from Verse and managing placement](DeviceReferenceAndLookup.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
