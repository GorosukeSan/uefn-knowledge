# class_and_team_selector_device

> Summary: Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
class_and_team_selector_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` changes class.
    # Sends the `agent` whose class changed.
    ClassSwitchedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` changes teams.
    # Sends the `agent` whose team changed.
    TeamSwitchedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Changes the `Agent`'s class.
    ChangeClass<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team.
    ChangeTeam<public>(Agent:agent):void = external {}

    # Changes the `Agent`'s team and class.
    ChangeTeamAndClass<public>(Agent:agent):void = external {}

    # Changes the selecting team.
    ChangeSelectorTeam<public>(Agent:agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ClassSwitchedEvent` | `ClassSwitchedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` changes class. Sends the `agent` whose class changed. |
| `TeamSwitchedEvent` | `TeamSwitchedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` changes teams. Sends the `agent` whose team changed. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ChangeClass](ChangeClass.md) | Changes the `Agent`'s class. |
| [ChangeTeam](ChangeTeam.md) | Changes the `Agent`'s team. |
| [ChangeTeamAndClass](ChangeTeamAndClass.md) | Changes the `Agent`'s team and class. |
| [ChangeSelectorTeam](ChangeSelectorTeam.md) | Changes the selecting team. |

## Behavior in the editor
<!-- CHK:BEGIN -->
