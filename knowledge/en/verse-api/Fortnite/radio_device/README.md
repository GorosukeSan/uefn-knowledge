# radio_device

> Summary: A radio that plays music provided by Fortnite, either from where it stands or from registered players.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for lobby or in-car music when you do not want to bring your own. For music and sound effects you imported, use [audio_player_device](../audio_player_device/README.md).

## How to use it
In this jukebox, each press of a button starts or stops the music.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

jukebox_device := class(creative_device):

    @editable
    PlayButton:button_device = button_device{}

    @editable
    Radio:radio_device = radio_device{}

    var IsPlaying:logic = false

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # Start from silence, even if the music is already playing
        Radio.Stop()
        set Subscriptions = array{PlayButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        if (IsPlaying?):
            Radio.Stop()
            set IsPlaying = false
        else:
            Radio.Play()
            set IsPlaying = true
```

No function tells you whether it is playing (v44.10), so keep that in a variable as the example does. It calls `Stop` at the start so that the variable matches what is really playing.

`Register(Agent)` adds a player as a source of the sound, for example a DJ who walks around with the music. Remove them with `Unregister` or `UnregisterAll` when done.

`Hide` only hides the radio itself. Call `Stop` to end the music as well.

## Declaration
```verse
# Used to play curated music from the device or one or more registered `agent`s.
radio_device<public> := class<concrete><final>(creative_device_base):
    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops playing audio from this device.
    Stop<public>():void = external {}

    # Adds the specified agent as a target for the Radio to play audio from
    Register<public>(Agent:agent):void = external {}

    # Removes the specified agent as a target for the Radio to play audio from if previously Registered
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered agents as targets for the Radio to play audio from
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Play` | Starts playing audio from this device. |
| `Stop` | Stops playing audio from this device. |
| `Register` | Adds the specified agent as a target for the radio to play audio from. |
| `Unregister` | Removes a registered agent as a target for the radio to play audio from. |
| `UnregisterAll` | Removes all previously registered agents. |
| `Show` | Shows this device in the world. |
| `Hide` | Hides this device from the world. |
