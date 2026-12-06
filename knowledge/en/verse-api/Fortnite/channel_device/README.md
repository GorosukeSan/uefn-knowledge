# channel_device

> Summary: Sends an Event for every signal it receives. A simple relay to connect multiple devices together. It can also broadcast an event to the playspace and listen for any other channel devices broadcasting to the playspace.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Sends an Event for every signal it receives. A simple relay to connect multiple devices together.
# It can also broadcast an event to the playspace and listen for any other channel devices broadcasting
# to the playspace.
channel_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ReceivedTransmitEvent` | `ReceivedTransmitEvent<public>:listenable(?agent) = external {}` | Signaled when either `Transmit` is called. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Transmit](Transmit.md) | Calls `ReceivedTransmitEvent`, optionally with `Agent` as the instigator. |
