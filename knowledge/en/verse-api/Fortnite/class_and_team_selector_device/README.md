# class_and_team_selector_device

> Summary: Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used together with `class_designer_device` to control how/when created classes can be accessed by `agent`s.
class_and_team_selector_device<public> := class<concrete><final>(creative_device_base):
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
