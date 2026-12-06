# hud_controller_device

> Summary: Used to show or hide parts of the HUD for players or teams. Use this with other devices such as the `hud_message_device`, `map_indicator_device`, and `billboard_device` to control exactly how much information players can see during a game, as well as how and when they see that information.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to show or hide parts of the HUD for players or teams. Use this with other devices such as the `hud_message_device`, `map_indicator_device`, and `billboard_device` to control exactly how much information players can see during a game, as well as how and when they see that information.
hud_controller_device<public> := class<concrete><final>(creative_device_base):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [UpdateAffectedClass](UpdateAffectedClass.md) | Sets the *Affected Class* option to `Agent`'s class. |
| [UpdateAffectedTeam](UpdateAffectedTeam.md) | Sets the *Affected Team* option to `Agent`'s team. |
| [ResetAffectedClass](ResetAffectedClass.md) | Resets the *Affected Class* option to its starting value. |
| [ResetAffectedTeam](ResetAffectedTeam.md) | Resets the *Affected Team* option to its starting value. |
