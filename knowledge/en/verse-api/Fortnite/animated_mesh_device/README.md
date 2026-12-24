# animated_mesh_device

> Summary: Places a skeletal mesh and plays a chosen animation. Verse can play, pause and reverse it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to move an animated mesh together with your game, such as a gate or a machine. For placing characters, [character_device](../character_device/README.md) compares the options.

## How to use it
Pulling a lever opens this gate, and 10 seconds later it closes by playing in reverse.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

animated_gate_device := class(creative_device):

    @editable
    Lever:button_device = button_device{}

    @editable
    Gate:animated_mesh_device = animated_mesh_device{}

    # Includes the length of the opening animation
    @editable
    OpenSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        # Do not move until the lever is pulled
        Gate.Pause()
        loop:
            Lever.InteractedWithEvent.Await()
            Gate.Play()
            Sleep(OpenSeconds)
            Gate.PlayReverse()
```

One opening animation is enough, because `PlayReverse` closes the gate. *Loop* is on by default, so turn it off. Otherwise the opening motion repeats.

No event tells you that playback has finished, so include the length of the animation in `OpenSeconds`.

## Declaration
```verse
# Used to select, spawn, and configure a skeletal mesh to play a specific animation.
animated_mesh_device<public> := class<concrete><final>(creative_device_base):
    # Starts or resumes playback of the animation.
    Play<public>():void = external {}

    # Pauses playback of the animation.
    Pause<public>():void = external {}

    # Starts or resumes reverse playback of the animation.
    PlayReverse<public>():void = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Play` | Starts the animation, or resumes it. |
| `Pause` | Pauses the animation. |
| `PlayReverse` | Plays the animation in reverse, or resumes it. |
