# map_indicator_device

> Summary: Used to create custom points of interest and markers on the minimap and overview map.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to create custom points of interest and markers on the minimap and overview map.
map_indicator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ActivateObjectivePulse](ActivateObjectivePulse.md) | Activates an objective pulse at `Agent`'s location pointing toward this device. |
| [DeactivateObjectivePulse](DeactivateObjectivePulse.md) | Deactivates the objective pulse at `Agent`'s location. |

## Behavior in the editor
<!-- CHK:BEGIN -->
