# rng_device

> Summary: Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated. * *Value Limit 1* is the minimum value for generation. * *Value Limit 2* is the maximum value for generation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated.
# * *Value Limit 1* is the minimum value for generation.
# * *Value Limit 2* is the maximum value for generation.
rng_device<public> := class<concrete><final>(creative_device_base):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `WinEvent` | `WinEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number >= *Winning Value*. |
| `LoseEvent` | `LoseEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number < *Winning Value*. |
| `RolledMaxEvent` | `RolledMaxEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number = maximum. |
| `RolledMinEvent` | `RolledMinEvent<public>:listenable(tuple()) = external {}` | Signaled when the generated number = minimum. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Activate](Activate.md) | Randomly generate a number between *Value Limit 1* and *Value Limit 2*. * If the number is >= *Winning Value* then `WinE |
| [Cancel](Cancel.md) | Cancels the active number generation. |
