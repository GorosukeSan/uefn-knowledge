# patchwork_device

> Summary: Base class for all Patchwork devices.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices/Patchwork`

## Declaration
```verse
# Base class for all Patchwork devices.
patchwork_device<public> := class<concrete>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
