# trigger_device

> Summary: Used to relay events to other linked devices.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to relay events to other linked devices.
trigger_device<public> := class<concrete><final>(trigger_base_device):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(?agent) = external {}` | Signaled when an `agent` triggers this device. Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Trigger](Trigger.md) | Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when t |
