# rng_device

> Summary: Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated. * *Value Limit 1* is the minimum value for generation. * *Value Limit 2* is the maximum value for generation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Used to generate random numbers between a minimum and maximum value. Events are signaled when numbers are generated.
# * *Value Limit 1* is the minimum value for generation.
# * *Value Limit 2* is the maximum value for generation.
rng_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the generated number >= *Winning Value*.
    WinEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number < *Winning Value*.
    LoseEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = maximum.
    RolledMaxEvent<public>:listenable(tuple()) = external {}

    # Signaled when the generated number = minimum.
    RolledMinEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Randomly generate a number between *Value Limit 1* and *Value Limit 2*.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    #  * `Agent` is used as the Instigator of the roll event.
    Activate<public>(Agent:agent):void = external {}

    # Randomly roll a number within the configured min + max value range.
    #  * If the number is >= *Winning Value* then `WinEvent` is fired.
    #  * If the number is < *Winning Value* then `LoseEvent` is fired.
    #  * If the number = minimum then `RolledMinEvent` is fired.
    #  * If the number = maximum then `RolledMaxEvent` is fired.
    Activate<public>():void = external {}

    # Cancels the active number generation.
    Cancel<public>():void = external {}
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

## Behavior in the editor
<!-- CHK:BEGIN -->
