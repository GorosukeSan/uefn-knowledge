# Audio Devices (Per-Player BGM, Sound Effects and Mixer)

> Summary: Pitfalls of `audio_player_device` and `audio_mixer_device` when playing different BGM or sound effects per player, switching music per location, or temporarily lowering a specific volume. `Register` + `Play()` during playback does not affect late joiners. Mixer registration changes need a re-apply. As of v43.00 there is no way to lower only the standard Fortnite sound effects.
> Applies to: UEFN v43.00

## Problem / Background
- With an `audio_player_device` set to "Registered Players Only", `Register(Player)` + `Play()` does **not play for the second and later players while it is playing** (Register only adds them to the next start; `Play()` during playback is ignored). Enabling "restart on start" sends everyone's track back to the beginning.
- An `audio_mixer_device` set to "audible to registered players" may not reflect registration changes made after the mix was activated.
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
- Reusing a mixer meant for another scene can silence a track. Check which mixer a scene references.

### 7. Putting your own SoundWave into an Audio Player
- Putting your own SoundWave into "Audio" with `DeviceToolset.SetClassicDeviceOption` was rejected in v43.10 as "not an allowed value" (only stock sounds are allowed).
- In editor Python, `load_object` the placed device and use `set_editor_property('Audio', sound_wave)`; it showed up in the Details panel too, and played in game.

```python
device = unreal.load_object(None, level_path + ":PersistentLevel.<AudioPlayer actor name>")
sound = unreal.load_asset("/<mount>/<folder>/SFX_X.SFX_X")
device.set_editor_property("Audio", sound)
```
- To check that it played, record only the game's audio and look at the frequency of each cue.
- When deleting unused sounds, remove them in an order that does not break references (parts → device → Verse → asset).

### 8. Weapon volume: raising the SoundWave Volume has no effect. Process the WAV itself and replace it
- SoundWave Volume is not shown in the UEFN Details panel, and setting it to a large value from a script made no audible difference. The source WAV peaked at nearly 0 dBFS, so raising the multiplier hits the final limiter (UE's volume multiplier also has an upper limit of about 4x).
- Processing: raise by a few dB → peak limiter with a short look-ahead (ceiling slightly below 0 dBFS) → trim silence. Raising it further hits the ceiling and makes little difference; to go louder, distort with a `tanh` soft clip. The weapon component has no volume setting, so adjust it on the sound asset.
- To replace by same-name import, use `replace_existing` of `AssetImportTask` (references are kept). `SoundWaveToolset.ImportFile`, on the other hand, cannot overwrite an existing asset and in v43.10 returns "already exists". Import under a new name such as `_Loud` without changing the original, then repoint references. Check length and channel count after import. Texture import can "replace with the same name".

### 9. `SetPresentableToPlayers` does not affect sound
- `SetPresentableToPlayers` affects only visuals (meshes, VFX); in a v43.12 session the sound of a `sound_component` did not go away. Setting the volume to 0 with a Control Bus did not work through a duplicated MSS either.
- What worked reliably was not playing the Verse-triggered sound in that scene, and placing a duplicate (silent version) with the `PlayAudio` modules that Niagara plays internally turned off (done with the placed object's prefab replacement setting). One effect can contain several `PlayAudio` modules, so turn off all of them.

### 10. Mixer traps: Sound-Class-less tracks get muted, and a re-apply overwrites the other side
- Setting certain sound-effect families to 0 in a mixer can also silence a track without a Sound Class. In a v43.10 session, a sequence track without a Sound Class fell into one of the muted families and was silenced.
- Make the entry point that stops a location's sound stop "track + mixer" together. If only the track is stopped, the mixer stays applied.
- `Reapply` in the sample in section 4 calls `ActivateMix` after 0.2 s even on the side that was unregistered. When a player enters another section of the game, the side that was left is therefore re-applied after the side that was entered.
- A camera change can also alter a track's volume. In a recording of a v43.12 session, the track played at about 1.5x volume for a few seconds, only while a camera cut was on screen. It does not happen without the cut. Setting the track's volume key to about 0.66x during the cut evened it out.

### 11. Create a Control Bus Mix to lower or silence built-in sounds
1. Right-click in the Content Browser, then Create Advanced Assets, Audio, Modulation, Control Bus Mix.
2. Add elements to Mix Stages and pick the sound category with Bus (`CB_FortFootstep` for footsteps, `CB_FortWeapon` for weapons and so on). The value is a volume scale; 0.0 silences it. Attack Time is the time taken to reach that value, and Release Time is the time taken to return after deactivation.
3. Put the asset into the mix of an Audio Mixer device and switch it with events or with `ActivateMix` / `DeactivateMix` in Verse.

- The unit of selection is a category. A single specific sound cannot be muted (same as section 6).
- Example use: lower everything except footsteps while the player is crouching.

### 13. Turn your own sound into a Patchwork instrument
1. Open the sound waves for editing and change the compression type to PCM.
2. Select the sound waves, right-click and create a Fusion Patch. Detailed sound settings are made on the Fusion Patch.
3. In the Details panel of the Patchwork instrument player, turn on Custom Instrument under Advanced and assign the Fusion Patch.

To play a sample only at its original pitch, set Min, Root and Max in the Fusion Patch to the same note. Only use audio that the terms of use allow.

### Change in v43.00
- 43.00 fixed "a sound/particle with AutoPlay off plays on `Enable()`". If code assumes `Enable()` makes a sound (for example, avoiding a Play call right after Enable), fix it.

## Anti-patterns
- Adding a late joiner with `Register` + `Play()` to a device that is already playing.
- Switching location BGM with a single device shared by everyone.
- Calling the mixer's `DeactivateMix` / `ActivateMix` in the same frame.

## Related
- [FortniteHUDControl](FortniteHUDControl.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [NiagaraAndCharacterVFX](NiagaraAndCharacterVFX.md)
