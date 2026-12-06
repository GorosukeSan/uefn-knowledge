# perception_trigger_device

> Summary: Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
perception_trigger_device<public> := class<concrete><final>(trigger_base_device):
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
