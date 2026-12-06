# damage_amplifier_powerup_device

> Summary: Used to amplify an `agent`'s damage temporarily. This applies to any weapon the `agent` is using at the time of the powerup.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to amplify an `agent`'s damage temporarily. This applies to any weapon the `agent` is using at the time of the powerup.
damage_amplifier_powerup_device<public> := class<concrete><final>(powerup_device):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMagnitude](SetMagnitude.md) | Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently |
| [GetMagnitude](GetMagnitude.md) | Returns the current *Magnitude* for the powerup. For the Damage Amplifier Powerup, this is the damage multiplier. |
