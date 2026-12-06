# health_powerup_device

> Summary: Used to regenerate an `agent`'s health and/or shields.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to regenerate an `agent`'s health and/or shields.
health_powerup_device<public> := class<concrete><final>(powerup_device):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetMagnitude](SetMagnitude.md) | Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any currently |
| [GetMagnitude](GetMagnitude.md) | Returns the current *Magnitude* for the powerup. For the Health Powerup, this is the amount of health or shield that the |
