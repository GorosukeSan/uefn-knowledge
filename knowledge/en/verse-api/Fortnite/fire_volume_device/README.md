# fire_volume_device

> Summary: Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
fire_volume_device<public> := class<concrete><final>(effect_volume_device):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Extinguish](Extinguish.md) | Extinguishes objects inside this device area. |
| [Ignite](Ignite.md) | Ignites objects inside this device area. |
