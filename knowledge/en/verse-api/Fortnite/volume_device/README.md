# volume_device

> Summary: Used to track when agents enter and exit a volume.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to track when agents enter and exit a volume.
volume_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` enters the device volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the device volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when an `creative_prop` entered the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when an `creative_prop` exited the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is in the volume.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentEntersEvent` | `AgentEntersEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters the device volume. |
| `AgentExitsEvent` | `AgentExitsEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` exits the device volume. |
| `PropEnterEvent` | `PropEnterEvent<public>:listenable(creative_prop) = external {}` | Signaled when an `creative_prop` entered the device volume. |
| `PropExitEvent` | `PropExitEvent<public>:listenable(creative_prop) = external {}` | Signaled when an `creative_prop` exited the device volume. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetAgentsInVolume](GetAgentsInVolume.md) | Returns an array of agents that are currently occupying the volume. |
| [IsInVolume](IsInVolume.md) | Succeeds when `Agent` is in the volume. |

## Behavior in the editor
<!-- CHK:BEGIN -->
