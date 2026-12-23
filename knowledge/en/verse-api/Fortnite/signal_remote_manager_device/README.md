# signal_remote_manager_device

> Summary: Used to trigger a custom response to a *Primary* or *Secondary* signal, sent by a *Signal Remote* item.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to trigger a custom response to a *Primary* or *Secondary* signal, sent by a *Signal Remote* item.
signal_remote_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a player has triggered the *Primary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    PrimarySignalEvent<public>:listenable(agent) = external {}

    # Signaled when a player has triggered the *Secondary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    SecondarySignalEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `PrimarySignalEvent` | `PrimarySignalEvent<public>:listenable(agent) = external {}` | Signaled when a player has triggered the *Primary* signal using a *Signal Remote* item. Sends the `agent` that triggered the signal. |
| `SecondarySignalEvent` | `SecondarySignalEvent<public>:listenable(agent) = external {}` | Signaled when a player has triggered the *Secondary* signal using a *Signal Remote* item. Sends the `agent` that triggered the signal. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
