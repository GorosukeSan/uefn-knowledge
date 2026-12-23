# trigger_device

> Summary: Used to relay events to other linked devices.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to relay events to other linked devices.
trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` triggers this device.
    # Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered through code).
    TriggeredEvent<public>:listenable(?agent) = external {}

    # Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when this device is setup to require one (for instance, you want to trigger the device only with a particular `agent`.
    Trigger<public>(Agent:agent):void = external {}

    # Triggers this device, causing it to activate its `TriggeredEvent` event.
    Trigger<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(?agent) = external {}` | Signaled when an `agent` triggers this device. Sends the `agent` that used this device. Returns `false` if no `agent` triggered the action (ex: it was triggered |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Trigger](Trigger.md) | Triggers this device with `Agent` being passed as the `agent` that triggered the action. Use an `agent` reference when t |

## Behavior in the editor
<!-- CHK:BEGIN -->
