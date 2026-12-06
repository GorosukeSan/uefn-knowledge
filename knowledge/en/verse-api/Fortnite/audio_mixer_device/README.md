# audio_mixer_device

> Summary: Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to manage sound buses via control bus mixes set on the Audio Mixer Device.
audio_mixer_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [ActivateMix](ActivateMix.md) | Activates the mix set on the audio mixer. |
| [DeactivateMix](DeactivateMix.md) | Deactivates the mix set on the audio mixer. |
| [Register](Register.md) | Adds `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options. |
| [Unregister](Unregister.md) | Removes `Agent` as a target when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers options. |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered `agent`s when using the *CanBeHeardBy* Registered Players or NonRegisteredPlayers opti |
