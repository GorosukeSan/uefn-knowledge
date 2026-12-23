# analytics_device

> Summary: Used to track `agent` events used to generate analytics.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to track `agent` events used to generate analytics.
analytics_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Submits an event for `Agent`.
    Submit<public>(Agent:agent):void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Submit](Submit.md) | Submits an event for `Agent`. |

## Behavior in the editor
<!-- CHK:BEGIN -->
