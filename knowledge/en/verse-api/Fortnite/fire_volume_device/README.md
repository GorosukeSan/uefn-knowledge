# fire_volume_device

> Summary: Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to specify an area which allows (or prevents) various objects, terrain, or buildings from being set on fire.
fire_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Extinguishes objects inside this device area.
    Extinguish<public>():void = external {}

    # Ignites objects inside this device area.
    Ignite<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Extinguish](Extinguish.md) | Extinguishes objects inside this device area. |
| [Ignite](Ignite.md) | Ignites objects inside this device area. |

## Behavior in the editor
<!-- CHK:BEGIN -->
