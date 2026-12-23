# Harmonix: syncing a game to the beat (Music Clock and MIDI)

> Summary: Harmonix is a MIDI toolkit on top of MetaSound, and `UMusicClockComponent` tells the game which bar and beat the music is on. The component does not start by itself, so call `Start`. The MetaSound output it reads is named `MIDI Clock` by default.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were played in PIE and the values were read.

## What it does

- Imports MIDI files (`UMidiFile`) and provides MetaSound nodes that play and process MIDI
- A sampler (Fusion Sampler with `UFusionPatch`) and effects (Delay, Distortion, DJ Filter, Stutter, tape stop and more)
- Music Clock: passes the bar, beat, tempo and section of the playing music to gameplay

There are two ways to follow the music: fire triggers on the beat entirely inside MetaSound, or read the Music Clock on the game side for events and time queries.

Harmonix and the Music Environment plugin it depends on are both Experimental and disabled by default. Enable them in the `.uproject` and restart; MetaSound is enabled along with them (Checked in the editor).

## How to use it

### Drive gameplay from the beat

1. Enable Harmonix.
2. Prepare a MetaSound Source. Duplicating the bundled `/Harmonix/Examples/Sources/MSS_MIDIMusicPlayer` (outputs `MIDI Clock` and Stereo; inputs `MIDI File`, `Patch`, `Simple Loop`) is the quickest (Checked in the editor). To build your own, create a MIDI Clock with a MIDI Player or Metronome node and connect it to a graph output.
3. Add an AudioComponent (with that MetaSound) and a Music Clock component to an actor. If the actor already has an AudioComponent, you do not need to assign the reference; it is used automatically (Checked in the editor).
4. In BeginPlay call Play on the AudioComponent and `Start` on the Music Clock.
5. Drive visuals from `BeatEvent` / `BarEvent`.

The bundled MIDI (`/Harmonix/Examples/MIDI/MIDI_4bars_c4`) is 120 BPM, 4/4, 8 seconds, and when looped it returns to the start every 8 seconds (Checked in the editor).

Reading the clock during PIE from Python (Unverified):

```python
import unreal

world = unreal.get_editor_subsystem(unreal.UnrealEditorSubsystem).get_game_world()
for actor in unreal.GameplayStatics.get_all_actors_of_class(world, unreal.Actor):
    clock = actor.get_component_by_class(unreal.MusicClockComponent)
    if clock:
        clock.start()
        unreal.log(clock.get_current_beats_per_minute())
```

On the very frame of `Start` the clock still reports stopped, so read values from the next frame on (Checked in the editor).

### Choosing what to use

| Goal | Use |
|---|---|
| Play music and follow its beat | `DriveMethod = MetaSound` (default) with a `MIDI Clock` output |
| Tempo only, without sound | `DriveMethod = WallClock` with `TempoMap` (a MIDI file) |
| Create it purely from code | `CreateMetasoundDrivenMusicClock` / `CreateWallClockDrivenMusicClock` |
| Pulse materials on the beat | A Music Tempometer component and a Material Parameter Collection |
| Judge player input timing | `GetDistanceToClosestBeat` with `ExperiencedTime` |
| Share one clock between systems | `AddTaggedClock` on `UMusicClockWorldSubsystem` |

### Timebases

Query functions take a `Timebase` argument; pick it by purpose.

| Value | Meaning | Use for |
|---|---|---|
| `AudioRenderTime` | Where audio is being rendered now | Scheduling the next musical event |
| `ExperiencedTime` | What the player hears and sees now (if latency is calibrated) | Judging input |
| `VideoRenderTime` | When the frame reaches the screen; default for queries and beat events | Visual sync |
| `RawAudioRenderTime` | The value before smoothing | Debugging |

Without calibration, VideoRender, AudioRender and Experienced returned the same value and only Raw differed by 10-40 ms (Checked in the editor).

## How it works

- The Music Clock receives the MetaSound `MIDI Clock` output on the game thread. The component does not tick itself; a dedicated subsystem updates it every frame.
- Small drift against audio time is absorbed by running at 0.98-1.02x; beyond 60 ms (CVar `au.MusicClockComponent.MaxErrorSecondsBeforeJump`) the clock jumps.
- Music Environment keeps, per world, a registry of tagged clocks and a "global authority" clock. A Music Clock does not register itself, so call `AddTaggedClock` or `PushGlobalMusicClockAuthority` yourself (an empty tag fails to register; setting the authority was Checked in the editor).
- In UE6, registering through the engine-wide `UMusicClockSourceManager` is deprecated in favour of the per-world `UMusicClockWorldSubsystem`.

## Pitfalls

- Nothing runs until you call `Start` (no auto-start).
- If the MetaSound output is not named `MIDI Clock`, set `MetasoundOutputName` to match.
- `MetasoundsAudioComponent` cannot be written from the editor or Python. Use an AudioComponent on the same actor, or connect with `ConnectToMetasoundOnAudioComponent`.
- Beat events use `VideoRenderTime` by default. Judge input with `ExperiencedTime`.
- The tempo map of a `UMidiFile` cannot be read from Python (Checked in the editor).
- There is no Harmonix MCP toolset, and no Verse API for reading the musical beat was found (as of main, 2026-11).
- The plugin is Experimental, so the API may change.

## Related

- [MetaSound](MetaSound.md)
- [Sequencer_MovieRender](Sequencer_MovieRender.md)
