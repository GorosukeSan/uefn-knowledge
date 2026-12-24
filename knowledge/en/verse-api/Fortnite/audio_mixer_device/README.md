# audio_mixer_device

> Summary: Switches the volume of whole categories of sound. Which sounds change and by how much is stored in an asset called a control bus mix.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to lower the music during dialogue, turn everything down underwater, or quiet everything but footsteps while crouching. It works on categories such as footsteps or weapons, so you cannot pick out a single sound.

To stop one piece of music, calling `Stop` on the [audio_player_device](../audio_player_device/README.md) playing it is enough.

## How to use it
`ActivateMix` applies the mix and `DeactivateMix` takes it off. This example turns other sounds down for the five seconds of an announcement.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

announcement_device := class(creative_device):

    @editable
    AnnounceTrigger:trigger_device = trigger_device{}

    @editable
    Voice:audio_player_device = audio_player_device{}

    # Holds a mix that lowers everything but the voice
    @editable
    DuckingMixer:audio_mixer_device = audio_mixer_device{}

    @editable
    VoiceSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        loop:
            AnnounceTrigger.TriggeredEvent.Await()
            DuckingMixer.ActivateMix()
            Voice.Play()
            Sleep(VoiceSeconds)
            DuckingMixer.DeactivateMix()
```

Section 11 of [Audio devices](../../../uefn/03_UI_Presentation/AudioDevices.md) shows how to create the mix asset and names the categories.

### Applying it to some players only
Set *Can Be Heard By* in the Details panel to registered (or non-registered) players, then add players with `Register(Agent)`. With other settings, registering has no effect.

Changing the list while the mix is active may not take effect. After changing it, call `DeactivateMix`, wait about 0.2 seconds, and call `ActivateMix` again (section 4 of the same page).

## Declaration
```verse
# Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
audio_mixer_device<public> := class<concrete><final>(creative_device_base):
    # Activates the mix set on the audio mixer.
    ActivateMix<public>():void = external {}

    # Deactivates the mix set on the audio mixer.
    DeactivateMix<public>():void = external {}

    # Adds `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Register<public>(Agent:agent):void = external {}

    # Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered `agent`s when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options.
    UnregisterAll<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `ActivateMix` | Activates the mix set on the audio mixer. |
| `DeactivateMix` | Deactivates the mix set on the audio mixer. |
| `Register` | Adds `Agent` as a target. Used with the registered or non-registered players options of *CanBeHeardBy*. |
| `Unregister` | Removes `Agent` as a target. |
| `UnregisterAll` | Removes all previously registered `agent`s. |

## Related
- [Audio devices](../../../uefn/03_UI_Presentation/AudioDevices.md)
