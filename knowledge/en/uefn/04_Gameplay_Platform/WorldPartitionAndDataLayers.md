# World Partition, data layers and spatial loading (check-in validation and "invisible / lingering" problems)

> Summary: The 3 causes of check-in World Partition validation failing in bulk just from changing an entity, how to handle "Is Spatially Loaded", and the order for loading data layers per person and who removes them. Read it when things a presentation shows and hides are invisible or linger on clients, and when check-in stops.
> Applies to: UEFN v43.12 | Confidence: Partially verified

## Problem / Background
- Changing one entity also puts the level package (umap) in the change list, and the check-in validation (the World Partition change-list validation) inspects the whole level. Findings unrelated to your own change appear all at once.
- An actor with "spatial loading" is not loaded on a device while that player is not nearby. For things a presentation (sequence) shows and hides, if they are loaded after the key has passed, they appear in the level's default state.
- If the order of loading and releasing data layers, or "who removes them", is wrong, players move with no floor or the layer disappears from everyone's screen.

## Solution

### 1. The 3 types of check-in validation findings (Partially verified (v43.10, editor))
The breakdown of a case where just changing an entity produced over 100 findings. Putting things into data layers yourself is the cause.
| Type | Rough count | Cause | Fix |
|---|---|---|---|
| The level references something inside a data layer | The most | A device that operates a prop, etc., references an actor placed in a data layer | Put the referencing side and the target in the same layer, or take the target out of the layer |
| Verse references a spatially-loaded-ON object | Next most | The `Is Spatially Loaded` of an actor that Verse references with `@editable` is ON | **Turn `Is Spatially Loaded` off for things Verse references** |
| A quality-switch mechanism and its targets are in different layers | A few | The manager actor that switches by quality and the lights it references are in different data layers | Put them in the same layer |
- The umap cannot be included if it is checked out by another user. Removing the umap from the check-in is thought to make the remaining findings go away (Unverified).
- The MapCheck warning "references a spatially loaded actor" does not stop publishing (→ [SessionValidationErrors](SessionValidationErrors.md), item 1). It is separate from the check-in validation findings, and the latter stop the check-in.
- A mismatch of spatial-loading settings between parent and child causes a validation error (such as a prop and its attachments). Keep parent and child aligned.

### 2. Always load actors that a presentation shows and hides (Unverified: an inference from several cases, and there is a counterexample where it did not work)
- Symptoms: objects from the last playback remain on the second one; for only 1–2 frames right after moving to a zone, things with their default display appear; a presentation does not appear only for particular people; the "restore" at the end of a segment does not arrive and an object remains.
- Inference: an actor with spatial loading is not loaded while that player is not nearby, and the sequence's show key passes in the meantime. When it is loaded later, it appears in the level default (still shown, or still hidden).
- Countermeasures (combine them):
  1. Always load things a presentation shows and hides (`is_spatially_loaded=False`).
  2. Set the level default to "hidden in game".
  3. Make separate sequences (for pre-processing and post-processing) that set the first frame of the next segment to "the last value of the previous segment".
- **Counterexample**: turning off spatial loading sometimes did not fix what remained on the second playback (checked on a private version). Moving the show/hide into a Verse component fixes it, but a position written every frame reaches clients in steps and stutters (→ the presentation-related pages under [03_UI_Presentation](../03_UI_Presentation/_Index.md)). Do not write "it worked" from the inference alone.

### 3. Load the data layer "first", and have the last person remove it (Partially verified (v43.10, live session, 2 players))
- With "move to the start point, then load", there was no floor collision and the player fell a long way (about 25 m). Start loading first, wait about 3 seconds, then move.
- The bug where one person leaving removed the layer from everyone's screen was resolved by "loading per person, and removing all at once when the last person leaves (end of the feature)". Do not remove it until the results screen has been viewed. On disconnect, only free the assignment.
- To load per person, play a sequence that has a data layer track on a per-person instigator-only device. The end state is ForceKeepState. Assign a device per person and free it when the length has passed (prevent mix-ups with a per-person serial number).
- Loading screen length = `Max(base loading-screen seconds, move delay + Max(loading-sequence length, minimum load seconds))`. The sequence length comes from `cinematic_sequence_device.GetSequenceLength()` (added in v43.00).
- An asset placed in a data layer whose initial state is Unloaded does not appear during the game unless something loads it. Character devices cannot be placed in data layers (confirmed while testing per-player visibility).
- For the detailed order and handling of mid-game leaves, see items 6 and 9 of [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md). Treat Verse fixes and the level's data layer settings as a pair, and do not roll back only one of them.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Start loading first, wait, then move, and hold for the loading screen
area_travel_device := class(creative_device):
    @editable
    TravelButton:button_device = button_device{}

    # A sequence with a data layer track
    @editable
    LoadSequence:cinematic_sequence_device = cinematic_sequence_device{}

    @editable
    Teleporter:teleporter_device = teleporter_device{}

    BaseLoadingSeconds:float = 5.0
    MoveDelaySeconds:float = 3.0
    MinimumLoadSeconds:float = 2.0

    # One sequence device serves one player; refuse others while it is in use
    var Busy:logic = false

    OnBegin<override>()<suspends>:void =
        TravelSubscription := TravelButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            TravelSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (not Busy?):
            set Busy = true
            spawn{ Travel(Agent) }

    Travel(Agent:agent)<suspends>:void =
        defer:
            set Busy = false
        LoadSequence.Play(Agent)
        Sleep(MoveDelaySeconds)
        # Do not move a player who left during the wait
        if (Player := player[Agent], Player.IsActive[]):
            Teleporter.Teleport(Agent)
            Sleep(LoadingSeconds() - MoveDelaySeconds)

    LoadingSeconds()<transacts>:float =
        LoadSeconds := Max(LoadSequence.GetSequenceLength(), MinimumLoadSeconds)
        Max(BaseLoadingSeconds, MoveDelaySeconds + LoadSeconds)
```

This plays the loading sequence for the player and moves them after 3 seconds. It then waits out the loading screen length from the formula above, and refuses other players until that ends, so two players never compete for the same sequence device. Showing the loading screen and assigning a device per player are not included.

### 4. Known issues with the data layer track (Unverified: a summary of forum reports; not checked by myself)
- There is a report that "from the second activation on it is visible for a few frames and then disappears" (FORT-1167009, not fixed), and a report that "data layers apply to everyone per server". Songs not replaying, post-launch operation, and instigator-only sequences not playing from the second round on are also unfixed, and no reliable workaround has been reported.
- When designing to play only to participants, whether the switch happens only on that person's screen or for everyone has not been fully confirmed even in a feature played by several people. Check it in live sessions with a varying number of players.

### 5. Teleporting to a far place: loading the destination and ways to preload (Unverified: an inference. The effect has not been checked in a live session)
- When moving to a zone far away, the destination has several hundred spatially-loaded-ON actors, and loading runs on the client after arrival (the same when moving with an entity's `SetGlobalTransform`). It was raised as a candidate for the phenomenon of the song sounding quiet (distant) after the transfer, but the causal link has not been confirmed.
- For the sound, first confirm in the settings that "it is not built to get quieter with distance": if the sequence's sound is on the master track, 2D, with no attenuation override and no SoundWave attenuation, volume does not change with position (Partially verified (v43.10 settings values)). Then suspect the mix (a song with no sound class falls into a standard group and is lowered by the scene's mix → item 10 of [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)).
- Isolation: does it also happen on a near transfer, and only for people moved again with `TeleportTo`?
- Three preloading ideas: (1) turn `Is Spatially Loaded` off for the destination (reliable, but it stays resident and uses memory); (2) point a fixed camera at the destination before the transfer (whether the loading reference is the camera position is Unverified as of v43.12); (3) gather the destination into a Runtime Data Layer and enable it a few seconds before the transfer with the sequence's Data Layer track (the same method as item 3; no Verse change needed; tune the timing in a live session).
- If you place a device that Verse references (such as `teleporter_device`) at the arrival point, always load it (item 1).

## Anti-patterns
- Referencing something in a data layer from a device or Verse in another layer (or no layer).
- Leaving `Is Spatially Loaded` ON for an actor Verse references.
- "Move to the start point, then load".
- Removing the data layer every time one person leaves.
- Asserting that the presentation "leftovers" are fixed just by turning spatial loading off.

## Related
- [SessionValidationErrors](SessionValidationErrors.md)
- [SequenceAndAudioDevices](SequenceAndAudioDevices.md)
- [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md)
- [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md)
