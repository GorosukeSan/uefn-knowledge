# perception_trigger_device

> Summary: Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
perception_trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` has direct line of sight to this device.
    # Sends the `agent` that has seen this device.
    AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` has lost direct line of sight to this device.
    # Sends the `agent` that has lost sight of this device.
    AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when this device has direct line of sight to an `agent`.
    # Sends the `agent` seen by this device.
    DeviceSeesAgentEvent<public>:listenable(agent) = external {}

    # Signaled when this device loses direct line of sight to an `agent`.
    # Sends the `agent` this device has lost sight of.
    DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetPerceivedAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsPerceived<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsLookingAtDevice<public>(Agent:agent)<transacts><decides>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AgentLooksAtDeviceEvent` | `AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` has direct line of sight to this device. Sends the `agent` that has seen this device. |
| `AgentLooksAwayFromDeviceEvent` | `AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` has lost direct line of sight to this device. Sends the `agent` that has lost sight of this device. |
| `DeviceSeesAgentEvent` | `DeviceSeesAgentEvent<public>:listenable(agent) = external {}` | Signaled when this device has direct line of sight to an `agent`. Sends the `agent` seen by this device. |
| `DeviceLosesSightOfAgentEvent` | `DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}` | Signaled when this device loses direct line of sight to an `agent`. Sends the `agent` this device has lost sight of. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetPerceivedAgents](GetPerceivedAgents.md) | Returns an array of agents that are currently of the class defined by this device. |
| [IsPerceived](IsPerceived.md) | Succeeds when `Agent` is registered to this checkpoint. |
| [GetLookingAtDeviceAgents](GetLookingAtDeviceAgents.md) | Returns an array of agents that are currently of the class defined by this device. |
| [IsLookingAtDevice](IsLookingAtDevice.md) | Succeeds when `Agent` is registered to this checkpoint. |

## Behavior in the editor
<!-- CHK:BEGIN -->
