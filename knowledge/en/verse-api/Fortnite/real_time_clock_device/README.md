# real_time_clock_device

> Summary: Used to trigger in game events based on real world time.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to trigger in game events based on real world time.
real_time_clock_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DurationElapsedEvent` | `DurationElapsedEvent<public>:listenable(tuple()) = external {}` | Signaled when the optional second *Duration* time has been reached. |
| `TimeReachedEvent` | `TimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when the target time is reached. |
| `EnablingAfterTimeReachedEvent` | `EnablingAfterTimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is enabled after the target time has been reached. |
| `EnablingBeforeTimeReachedEvent` | `EnablingBeforeTimeReachedEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is enabled before the target time has been reached. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
