# audio_player_device

> Summary: Plays sound effects and music. The sound, volume and range are set on the device; from Verse you decide when it plays and for whom.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to play sound in response to events in code: a correct answer, music per area, a countdown. To match sound exactly to an animated scene, put the sound in the sequence of a [cinematic_sequence_device](../cinematic_sequence_device/README.md).

## How to use it
This example plays music only to people who enter an area, and stops it when they leave.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Plays music only to the people inside an area
area_music_device := class(creative_device):
    @editable
    Area:volume_device = volume_device{}

    # Set to Heard by Instigator
    @editable
    Music:audio_player_device = audio_player_device{}

    OnBegin<override>()<suspends>:void =
        Area.AgentEntersEvent.Subscribe(OnEnter)
        Area.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        Music.Play(Agent)

    OnExit(Agent:agent):void =
        Music.Stop(Agent)
```

`Play(Agent)` and `Stop(Agent)` work only when the device is set to `Heard by Instigator`. For a sound everyone hears, call `Play()` with no argument.

When played for each person separately, people hear different points of the music.

## Behavior and notes
### Playing from a character
An agent passed to `Register(Agent)` becomes a source of the sound the next time it plays, for example a noise that comes from the player being "it".

Registration takes effect from the next playback and does not join a sound already playing. To let a late arrival hear the current music, use `Play(Agent)`, not `Register`.

### When there is no sound
A device that is disabled does not play. `Disable` also stops the current sound, so use `Stop` when you only want to end what is playing. If there is still no sound, check that the form of `Play` you call matches the device's setting for who can hear it.

## Declaration
```verse
# Used to configure and play audio from the device location or from registered `agent`s.
audio_player_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device. Allows this device to be triggered from other linked devices (i.e. triggers) and allow calls to `Play` to succeed.
    Enable<public>():void = external {}

    # Disables this device. No longer allows this device to be triggered from other linked devices (i.e. triggers) and will stop any currently playing audio.
    Disable<public>():void = external {}

    # Starts playing audio from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
    Play<public>(Agent:agent):void = external {}

    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigator*.
    Stop<public>(Agent:agent):void = external {}

    # Stops any audio playing from this device.
    Stop<public>():void = external {}

    # Adds `Agent` as a target to play audio from when activated.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` as a target to play audio from when activated.
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered `agent`s as valid targets to play audio from when activated.
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device and stops any sound playing. |
| `Play` | Plays the sound. Pass a player to play it only for them. |
| `Stop` | Stops the sound. Pass the player for a sound played only for them. |
| `Register` | Adds an agent as a sound source, from the next playback. |
| `Unregister` | Removes a registered agent. |
| `UnregisterAll` | Removes all registered agents. |
| `Show` | Shows the device in the world. |
| `Hide` | Hides the device from the world. |

## Related
- [Who sequences and audio play for](../../../uefn/04_Gameplay_Platform/SequenceAndAudioDevices.md)
- [cinematic_sequence_device](../cinematic_sequence_device/README.md)
