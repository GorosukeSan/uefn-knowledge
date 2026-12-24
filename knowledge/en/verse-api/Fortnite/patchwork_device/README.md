# patchwork_device

> Summary: Common parent of the 16 Patchwork devices for building music. From Verse, all you can do is enable and disable them.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices/Patchwork`

## When to use it
Patchwork builds music by connecting devices. You set the patterns and the wiring in the editor, with device options and cables. Verse is there to start and stop them to suit the moment.

None of the types has functions of its own. Instead of one variable per type, you can take them all in one array of the parent type `patchwork_device`.

To simply play one track, [audio_player_device](../audio_player_device/README.md) is easier.

## How to use it
Use it for changes such as adding drums when a fight starts or silencing everything when a player leaves a room. In this example, `Devices` accepts any type of Patchwork device.

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/Patchwork }
using { /Verse.org/Simulation }

# Each press stops or restarts all the listed Patchwork devices together
patchwork_switch_device<public> := class(creative_device):

    @editable
    ToggleButton:button_device = button_device{}

    @editable
    Devices:[]patchwork_device = array{}

    var Playing:logic = true

    OnBegin<override>()<suspends>:void =
        Subscription := ToggleButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        set Playing = if (Playing?) then false else true
        for (Device : Devices):
            if (Playing?):
                Device.Enable()
            else:
                Device.Disable()
```
(type-checked, v44.10)

Verse has no function to change the tempo or volume. To change a value during play, wire up something like `value_setter_device` beforehand and switch that device from Verse.

## Types of devices
| Role | Type | What it does |
| --- | --- | --- |
| Making rhythm and patterns | `music_manager_device` | Sets the shared tempo, key and timeline |
| Making rhythm and patterns | `drum_sequencer_device` | Creates drum patterns |
| Making rhythm and patterns | `note_sequencer_device` | Creates melodic patterns |
| Making rhythm and patterns | `note_progressor_device` | Transposes notes to follow a chord progression |
| Turning notes into sound | `instrument_player_device` | Plays notes with instrument samples |
| Turning notes into sound | `drum_player_device` | Plays notes with drum samples |
| Turning notes into sound | `omega_synthesizer_device` | Plays notes with a customizable synthesizer |
| Turning notes into sound | `speaker_device` | Outputs the audio for players to hear |
| Changing the sound | `distortion_effect_device` | Applies distortion |
| Changing the sound | `echo_effect_device` | Applies an echo |
| Changing the sound | `lfo_modulator_device` | Changes a setting on another device in a repeating pattern |
| Changing the sound | `step_modulator_device` | Changes a setting on another device in steps over time |
| Changing the sound | `value_setter_device` | Changes a setting on another device when triggered |
| Connecting to other devices | `note_trigger_device` | Sends events to devices based on notes |
| No description in the digest | `cable_splitter_device` | Nothing but the name describes it |
| No description in the digest | `song_sync_device` | Nothing but the name describes it |

See [AudioDevices](../../../uefn/03_UI_Presentation/AudioDevices.md) for how to use your own sound as an instrument.

## Declaration
```verse
# Base class for all Patchwork devices.
patchwork_device<public> := class<concrete>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

All 16 types are declared in this form, with nothing inside.
```verse
cable_splitter_device<public> := class<concrete><final>(patchwork_device):
song_sync_device<public> := class<concrete><final>(patchwork_device):
```

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
