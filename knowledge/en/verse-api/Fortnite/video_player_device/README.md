# video_player_device

> Summary: Plays videos provided by Fortnite on a screen in your island or on players' displays.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it for a big screen at a concert or a small picture-in-picture (PIP) window in the corner. For scenes you made yourself, use [cinematic_sequence_device](../cinematic_sequence_device/README.md).

## How to use it
Pressing the button at a seat shows the video in full screen to that player only, and pressing it again goes back.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

theater_button_device := class(creative_device):

    @editable
    SeatButton:button_device = button_device{}

    @editable
    Screen:video_player_device = video_player_device{}

    # Players currently watching in full screen
    var IsWatching:[agent]logic = map{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{SeatButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        WasWatching := IsWatching[Agent] or false
        if (WasWatching?):
            Screen.ExitFullScreen(Agent)
        else:
            Screen.EnterFullScreen(Agent)
        if (set IsWatching[Agent] = logic{not WasWatching?}) {}
```

How the video is shown can differ per player. Use `EnterFullScreen` and `ExitFullScreen` for full screen, and `MakePIPFullScreen`, `MakePIPDefaultSize` and `HidePIP` for the small window. The digest gives `ExitFullScreen` the same description as `EnterFullScreen`, but as its name says, it leaves full screen.

No function changes the playback position for one player only. `Restart` goes back to the beginning, and `Seek` jumps to *Triggered Seek Time* from the Details panel. After `Seek` the picture pauses while it buffers, so avoid it where sound or effects are timed to the video.

### With more than one video device
The device with the highest *Stream Priority* plays. `TakeControl` cuts in regardless of priority, with audio only from this device. Priority does not work again until `ReleaseControl`, so always release it when you are done.

`StreamStartedEvent` tells you, per player, that this device's video has taken over. `EndForAll` stops all video devices on the island.

## Declaration
```verse
# Used to display curated videos onto in-game screens or player HUDs.
video_player_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device becomes the controlling streaming device for the `agent`.
    StreamStartedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Enables collision checks on this device.
    EnableCollision<public>():void = external {}

    # Disables collision checks on this device.
    DisableCollision<public>():void = external {}

    # Transitions to fullscreen for `Agent`.
    EnterFullScreen<public>(Agent:agent):void = external {}

    # Transitions to fullscreen for `Agent`.
    ExitFullScreen<public>(Agent:agent):void = external {}

    # Hides the picture-in-picture video from `Agent`.
    HidePIP<public>(Agent:agent):void = external {}

    # Transitions the picture-in-picture video to the default size for `Agent`.
    MakePIPDefaultSize<public>(Agent:agent):void = external {}

    # Transitions the picture-in-picture video to full screen for `Agent`.
    MakePIPFullScreen<public>(Agent:agent):void = external {}

    # Turns off all streaming devices of this type on the island.
    EndForAll<public>():void = external {}

    # Restart the stream from the beginning.
    Restart<public>():void = external {}

    # Seeks to the *Triggered Seek Time*. Caution: The stream will pause while the video buffers when seeking.
    Seek<public>():void = external {}

    # Stops the currently playing stream and starts the custom stream with the audio only playing from this device. *Stream Priority* will not work until control is released.
    TakeControl<public>():void = external {}

    # If any streaming device has forced control of the stream, this will release it and play the highest priority stream in line.
    ReleaseControl<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StreamStartedEvent` | `listenable(agent)` | Signaled when this device becomes the controlling streaming device for the `agent`. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `EnableCollision` | Enables collision checks on this device. |
| `DisableCollision` | Disables collision checks on this device. |
| `EnterFullScreen` | Transitions to fullscreen for `Agent`. |
| `ExitFullScreen` | Leaves fullscreen for `Agent`. |
| `HidePIP` | Hides the picture-in-picture video from `Agent`. |
| `MakePIPDefaultSize` | Transitions the picture-in-picture video to the default size for `Agent`. |
| `MakePIPFullScreen` | Transitions the picture-in-picture video to full screen for `Agent`. |
| `EndForAll` | Turns off all streaming devices of this type on the island. |
| `Restart` | Restarts the stream from the beginning. |
| `Seek` | Seeks to the *Triggered Seek Time*. The stream pauses while the video buffers. |
| `TakeControl` | Stops the current stream and plays this device's custom stream, with audio only from this device. *Stream Priority* does not work until control is released. |
| `ReleaseControl` | Releases forced control of the stream and plays the highest priority stream in line. |
