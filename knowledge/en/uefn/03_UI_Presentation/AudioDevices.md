# Audio Devices (Per-Player BGM, Sound Effects and Mixer)

> Summary: Pitfalls of `audio_player_device` and `audio_mixer_device` when playing different BGM or sound effects per player, switching music per location, or temporarily lowering a specific volume. `Register` + `Play()` during playback does not affect late joiners. Mixer registration changes need a re-apply. As of v43.00 there is no way to lower only the standard Fortnite sound effects.
> Applies to: UEFN v43.00 | Confidence: Partially verified (live-session / build records; versions are noted per item)

## Problem / Background
- With an `audio_player_device` set to "Registered Players Only", `Register(Player)` + `Play()` does **not play for the second and later players while it is playing** (Register only adds them to the next start; `Play()` during playback is ignored). Enabling "restart on start" sends everyone's track back to the beginning.
- An `audio_mixer_device` set to "audible to registered players" seems to reflect registration changes only when the mix is activated (and on respawn).
- As of v43.00 there is no way to lower only the standard Fortnite sound effects (level-up sound and so on).

## Solution

### 1. Per-player playback: Instigator Only + Play(Player) / Stop(Player)
- Set the device to Instigator Only and play individually with `Play(Player)` / `Stop(Player)`. Playback positions drift per player (accept this).
- "Stop the last sound and play the next": record the last device per player, call `Stop(P)`, then `Play(P)` with the new sound. Represent sound IDs with `enum<open>` and keep ID/device pairs in an array.

### 2. Location BGM as a per-player stack
- Push the "sound component of the location entered" per player and play **only the last one** (entering another place inside a larger area plays that place's track; leaving returns to the larger area's track).
- The location only notifies "entered this location". Which sound plays is decided by the sound component attached to the location's entity.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach this to the entity of each place (a child of the entity that has place_music_stack_component).
place_music_component<public> := class<final_super>(component):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}
    @editable
    Music:audio_player_device = audio_player_device{}
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            for (Stack : Entity.FindAncestorComponents(place_music_stack_component)):
                Stack.Enter(Player, Self)

    OnExited(Agent:agent):void =
        if (Player := player[Agent]):
            for (Stack : Entity.FindAncestorComponents(place_music_stack_component)):
                Stack.Leave(Player, Self)

# Attach this to the parent entity of the places. It keeps one stack of places per player.
place_music_stack_component<public> := class<final_super>(component):
    var Stacks:[player][]place_music_component = map{}

    Enter<public>(Player:player, Place:place_music_component):void =
        Stack := Stacks[Player] or array{}
        if (Top := Stack[Stack.Length - 1]):
            Top.Music.Stop(Player)
        Place.Music.Play(Player)
        if (set Stacks[Player] = Stack + array{Place}) {}

    Leave<public>(Player:player, Place:place_music_component):void =
        Stack := Stacks[Player] or array{}
        NewStack := for (Item : Stack, Item <> Place) { Item }
        if (Top := Stack[Stack.Length - 1], Top = Place):
            Place.Music.Stop(Player)
            if (NewTop := NewStack[NewStack.Length - 1]):
                NewTop.Music.Play(Player)
        if (set Stacks[Player] = NewStack) {}
```

Stacking the devices themselves and comparing them cannot be written, because `audio_player_device` is not `<unique>` and cannot be compared with `<>`.

```verse
# NG: audio_player_device cannot be compared (it is not <unique>)
NewStack := for (M : Stack, M <> Music) { M }
```

### 3. Share one tagged device for common sound effects, and do not stop when it is missing
- Do not add an `@editable` per location. Place one `audio_player_device` with a Verse tag (set to audible to the instigator only).
- At start, search by tag in `spawn{}` (so the search wait does not delay start), and play to participants only with `Play(Agent)`. If it is not placed, log it and keep the feature running.

### 4. Re-apply mixer registration changes with Deactivate → wait → Activate
- On every `Register` / `Unregister`: `DeactivateMix()` → about 0.2 s → `ActivateMix()`.
- If another register/unregister arrives during the wait, compare serial numbers and call `ActivateMix()` **only for the last one** (so consecutive registrations do not overlap their re-applies).
- **Switching off and on in the same frame is not reflected** (the previous mix stayed).
- Side effect: during the re-apply, other players also get a fade.
- Disputed: "reflected only when activated" is an inference. One record saw it happen in a live session; the other was not confirmed there, and it is unsettled.

(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Attach this to an entity. Assign the mixer and the zone in the details panel.
mixer_reapply_component<public> := class<final_super>(component):
    @editable
    Mixer:audio_mixer_device = audio_mixer_device{}
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    # Number of the latest re-apply request. Older requests see that it moved on and do nothing.
    var Ticket:int = 0
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscriptions = array:
            Zone.AgentEntersEvent.Subscribe(OnEntered)
            Zone.AgentExitsEvent.Subscribe(OnExited)

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Agent:agent):void =
        Mixer.Register(Agent)
        spawn{Reapply()}

    OnExited(Agent:agent):void =
        Mixer.Unregister(Agent)
        spawn{Reapply()}

    Reapply()<suspends>:void =
        set Ticket += 1
        MyTicket := Ticket
        Mixer.DeactivateMix()
        Sleep(0.2)
        # Only the last request activates the mix again.
        if (MyTicket = Ticket):
            Mixer.ActivateMix()
```

### 5. Mute as a reference count
- `ActivateMix` when registrants go 0 → 1, `DeactivateMix` when 1 → 0.
- The forced-mute lock goes up and down with a per-player counter (so overlapping effects do not break depending on release order).
- Passing a debug string that names the caller on each call makes it easier to trace why a sound does not come back.

### 6. Standard sound effects cannot be lowered individually (as of v43.00)
- The mix reaches only the sound class of all sound effects (`CB_FortSFX`). Either lower all SFX, or hold the event that plays the standard sound (for example `Award` of an accolades device) and run them together later.
- In one case a track went silent because a mixer for another scene was reused in the wrong scene.

### 7. Putting your own SoundWave into an Audio Player (Partially verified (v43.10, in a live session))
- Putting your own SoundWave into "Audio" with `DeviceToolset.SetClassicDeviceOption` was rejected as "not an allowed value" (only stock sounds are allowed).
- In editor Python, `load_object` the placed device and use `set_editor_property('Audio', sound_wave)`; it showed up in the Details panel too, and played in game.

```python
device = unreal.load_object(None, level_path + ":PersistentLevel.<AudioPlayer actor name>")
sound = unreal.load_asset("/<mount>/<folder>/SFX_X.SFX_X")
device.set_editor_property("Audio", sound)
```
- To check that it played, record only the game's audio and look at the frequency of each cue.
- When deleting unused sounds, remove them in an order that does not break references (parts → device → Verse → asset).

### 8. Weapon volume: raising the SoundWave Volume has no effect. Process the WAV itself and replace it (Partially verified (WAV measurements); how it sounds in game is subjective)
- SoundWave Volume is not shown in the UEFN Details panel, and setting it to a large value from a script made no audible difference. The source WAV peaked at nearly 0 dBFS, so raising the multiplier hits the final limiter (UE's volume multiplier also has an upper limit of about 4x).
- Processing: raise by a few dB → peak limiter with a short look-ahead (ceiling slightly below 0 dBFS) → trim silence. Raising it further hits the ceiling and makes little difference; to go louder, distort with a `tanh` soft clip. The weapon component has no volume setting, so adjust it on the sound asset.
- To replace by same-name import, use `replace_existing` of `AssetImportTask` (references are kept). `SoundWaveToolset.ImportFile`, on the other hand, cannot overwrite an existing asset and returns "already exists" (Partially verified (v43.10)). Import under a new name such as `_Loud` without changing the original, then repoint references. Check length and channel count after import. Texture import could "replace with the same name".

### 9. `SetPresentableToPlayers` does not affect sound (Partially verified (v43.12, live session))
- `SetPresentableToPlayers` affects only visuals (meshes, VFX); the sound of a `sound_component` does not go away. Setting the volume to 0 with a Control Bus did not work through a duplicated MSS either.
- What worked reliably was not playing the Verse-triggered sound in that scene, and placing a duplicate (silent version) with the `PlayAudio` modules that Niagara plays internally turned off (done with the placed object's prefab replacement setting). One effect had several `PlayAudio` modules.

### 10. Mixer traps: Sound-Class-less tracks get muted, and a re-apply overwrites the other side
- A mixer on the area where players wait set certain sound-effect families to 0, so a sequence track without a Sound Class fell into one of those families and was silenced (Partially verified (v43.10, live session): the cause was identified in a live session; the fix has not been re-checked afterwards). Places inside that area kept the mixer applied. This was handled by widening the entry point that stops a location's sound into one that stops "track + mixer". It was audible only at the moment the game ended because the mixer came off first.
- Our own component (the routine that re-applies the mixer; it corresponds to `Reapply` in the sample in section 4; it is not an Epic API) calls `ActivateMix` after 0.2 s even on the side that was unregistered (the area where players wait), so when entering another section of the game the side that was left was re-applied after the side that was entered. When a mix applies globally, the last one wins, which is a candidate cause for the entered side's bus settings not working in a live session (Unverified: candidate).
- At the moment of moving between sections of the game, a track's volume rose by a few dB for a few seconds (Unverified: a single observation). The log showed neither Verse audio operations nor mixer attach/detach at each move; it was an interval where position rewrite, `PutInStasis`, camera restore and world loading happen together. Shortening the `PutInStasis` hold made the difference between recordings with and without the camera small (the cause was not identified). How to measure: compare two recordings of the same track by their waveform difference in 0.1 s steps.

### 11. Create a Control Bus Mix to lower or silence built-in sounds (Unverified: public information from 2023-2024)
1. Right-click in the Content Browser, then Audio, Modulation, Control Bus Mix.
2. Add elements to Mix Stages and pick the sound category with Bus. The value is the volume; 0.0 silences it completely. Attack Time and similar fields are the time taken to reach that value.
3. Put the asset into the mix of an Audio Mixer device and switch it with events or with `ActivateMix` / `DeactivateMix` in Verse.

- The unit of selection is a category. A single specific sound cannot be muted (same as section 6).
- Example use: lower everything except footsteps while the player is crouching.

### 12. Make your own music obey the streamer-safe music mute (Unverified: hearsay from 2024; behaviour not checked)
- A sound asset has a `MuteForStreamSafe` checkbox under Asset User Data. When it is on, players who turned off copyrighted music in Fortnite's settings reportedly do not hear that sound either. If your island uses licensed music, check the setting and the behaviour before publishing.

### 13. Turn your own sound into a Patchwork instrument (Unverified: public information from around v29.40)
- Right-click a sound wave to create a Fusion Patch, and set it as the custom instrument of a Patchwork instrument player. Detailed sound settings are made on the Fusion Patch. Only use audio that the terms of use allow.

### Change in v43.00
- 43.00 fixed "a sound/particle with AutoPlay off plays on `Enable()`". If code assumes `Enable()` makes a sound (for example, avoiding a Play call right after Enable), fix it (Unverified (may have changed since v43)).

## Anti-patterns
- Adding a late joiner with `Register` + `Play()` to a device that is already playing.
- Switching location BGM with a single device shared by everyone.
- Calling the mixer's `DeactivateMix` / `ActivateMix` in the same frame.

## Related
- [FortniteHUDControl](FortniteHUDControl.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
