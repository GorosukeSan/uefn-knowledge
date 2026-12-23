# animated_mesh_device

> Summary: Used to select, spawn, and configure a skeletal mesh to play a specific animation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Function | Description (digest) |
| --- | --- |
| [Play](Play.md) | Starts or resumes playback of the animation. |
| [Pause](Pause.md) | Pauses playback of the animation. |
| [PlayReverse](PlayReverse.md) | Starts or resumes reverse playback of the animation. |

## Behavior in the editor
<!-- CHK:BEGIN -->
