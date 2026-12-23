# channel_device

> Summary: Sends an Event for every signal it receives. A simple relay to connect multiple devices together. It can also broadcast an event to the playspace and listen for any other channel devices broadcasting to the playspace.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when either `Transmit` is called.
    ReceivedTransmitEvent<public>:listenable(?agent) = external {}

    # Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator.
    Transmit<public>(Agent:?agent):void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `ReceivedTransmitEvent<public>:listenable(?agent) = external {}` | Signaled when either `Transmit` is called. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Transmit](Transmit.md) | Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator. |

## Behavior in the editor
<!-- CHK:BEGIN -->
