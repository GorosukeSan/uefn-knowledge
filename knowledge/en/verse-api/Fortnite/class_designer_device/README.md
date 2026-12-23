# class_designer_device

> Summary: Used together with `class_and_team_selector_device` to create class based gameplay. Defines custom class attributes and inventory loadouts.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used together with `class_and_team_selector_device` to create class based gameplay. Defines custom class attributes and inventory loadouts.
class_designer_device<public> := class<concrete><final>(creative_device_base):
    # Returns an array of agents that are currently of *Class* defined by this device.
    GetClassMembers<public>()<reads>:[]agent = external {}

    # Is true if `Agent` is on *Class* defined by this device.
    IsOfClass<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetClassMembers](GetClassMembers.md) | Returns an array of agents that are currently of *Class* defined by this device. |
| [IsOfClass](IsOfClass.md) | Is true if `Agent` is on *Class* defined by this device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
