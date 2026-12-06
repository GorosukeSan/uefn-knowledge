# audio_player_device

> Summary: Used to configure and play audio from the device location or from registered `agent`s.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to configure and play audio from the device location or from registered `agent`s.
audio_player_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. Allows this device to be triggered from other linked devices (i.e. triggers) and allow calls to `Pl |
| [Disable](Disable.md) | Disables this device. No longer allows this device to be triggered from other linked devices (i.e. triggers) and will st |
| [Play](Play.md) | Starts playing audio from this device for `Agent`. This can only be used when the device is set to be *Heard by Instigat |
| [Stop](Stop.md) | Stops any audio playing from this device for `Agent`. This can only be used when the device is set to be *Heard by Insti |
| [Register](Register.md) | Adds `Agent` as a target to play audio from when activated. |
| [Unregister](Unregister.md) | Removes `Agent` as a target to play audio from when activated. |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered `agent`s as valid targets to play audio from when activated. |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
