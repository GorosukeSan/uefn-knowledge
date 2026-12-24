# dance_mannequin_device

> Summary: Used to project a hologram of a character performing dance emotes.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to project a hologram of a character performing dance emotes.
dance_mannequin_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates the hologram using *Default Preset* options.
    ActivateDefaultPreset<public>():void = external {}

    # Activates the hologram using *Preset 2* options.
    ActivatePreset2<public>():void = external {}

    # Activates the hologram using *Preset 3* options.
    ActivatePreset3<public>():void = external {}

    # Activates the hologram using `Agent`'s skin and emotes.
    ActivateSkinAndEmoteCapture<public>(Agent:agent):void = external {}

    # Deactivates the hologram.
    DeactivateSkinAndEmoteCapture<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
| `ActivateDefaultPreset` | Activates the hologram using *Default Preset* options. |
| `ActivatePreset2` | Activates the hologram using *Preset 2* options. |
| `ActivatePreset3` | Activates the hologram using *Preset 3* options. |
| `ActivateSkinAndEmoteCapture` | Activates the hologram using `Agent`'s skin and emotes. |
| `DeactivateSkinAndEmoteCapture` | Deactivates the hologram. |
