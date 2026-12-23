# timer_device

> Summary: Provides a way to keep track of the time something has taken, either for scoreboard purposes, or to trigger actions. It can be configured in several ways, either acting as a countdown to an event that is triggered at the end, or as a stopwatch for an action that needs to be completed before a set time runs out.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Provides a way to keep track of the time something has taken, either for scoreboard purposes, or to trigger actions. It can be configured in several ways, either acting as a countdown to an event that is triggered at the end, or as a stopwatch for an action that needs to be completed before a set time runs out.
timer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the timer completes or ends with success.
    # Sends the `agent` that activated the timer, if any.
    SuccessEvent<public>:listenable(?agent) = external {}

    # Signaled when the timer completes or ends with failure.
    # Sends the `agent` that activated the timer, if any.
    FailureEvent<public>:listenable(?agent) = external {}

    # Signaled when the timer enters *Urgency Mode*.
    # Sends the `agent` that activated the timer, if any.
    StartUrgencyModeEvent<public>:listenable(?agent) = external {}

    # Enables this device for `Agent`.
    Enable<public>(Agent:agent):void = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device for `Agent`. While disabled this device will not receive signals.
    Disable<public>(Agent:agent):void = external {}

    # Disables this device. While disabled this device will not receive signals.
    Disable<public>():void = external {}

    # Resets the timer back to its base time and stops it for `Agent`.
    (/Fortnite.com/Devices/timer_device:)Reset<public>(Agent:agent):void = external {}

    # Resets the timer back to its base time and stops it.
    (/Fortnite.com/Devices/timer_device:)Reset<public>():void = external {}

    # Resets the timer back to its base time and stops it for all `agent`s.
    ResetForAll<public>(Agent:agent):void = external {}

    # Resets the timer back to its base time and stops it for all `agent`s.
    ResetForAll<public>():void = external {}

    # Starts the timer for `Agent`.
    Start<public>(Agent:agent):void = external {}

    # Starts the timer.
    Start<public>():void = external {}

    # Pauses the timer for `Agent`.
    Pause<public>(Agent:agent):void = external {}

    # Pauses the timer.
    Pause<public>():void = external {}

    # Resumes the timer for `Agent`.
    Resume<public>(Agent:agent):void = external {}

    # Resumes the timer.
    Resume<public>():void = external {}

    # Completes the timer for `Agent`.
    Complete<public>(Agent:agent):void = external {}

    # Completes the timer.
    Complete<public>():void = external {}

    # Starts the timer for all `agent`s.
    StartForAll<public>(Agent:agent):void = external {}

    # Starts the timer for all `agent`s.
    StartForAll<public>():void = external {}

    # Pauses the timer for all `agent`s.
    PauseForAll<public>(Agent:agent):void = external {}

    # Pauses the timer for all `agent`s.
    PauseForAll<public>():void = external {}

    # Resumes the timer for all `agent`s.
    ResumeForAll<public>(Agent:agent):void = external {}

    # Resumes the timer for all `agent`s.
    ResumeForAll<public>():void = external {}

    # Completes the timer for all `agent`s.
    CompleteForAll<public>(Agent:agent):void = external {}

    # Completes the timer for all `agent`s.
    CompleteForAll<public>():void = external {}

    # Saves this device's data for `Agent`.
    Save<public>(Agent:agent):void = external {}

    # Loads this device's saved data for `Agent`.
    Load<public>(Agent:agent):void = external {}

    # Clears this device's saved data for `Agent`.
    ClearPersistenceData<public>(Agent:agent):void = external {}

    # Clears this device's saved data for all `agent`s.
    ClearPersistenceDataForAll<public>(Agent:agent):void = external {}

    # Clears this device's saved data for all `agent`s.
    ClearPersistenceDataForAll<public>():void = external {}

    # Sets the remaining time (in seconds) on the timer, if active, on `Agent`.
    SetActiveDuration<public>(Time:float, Agent:agent):void = external {}

    # Sets the remaining time (in seconds) on the timer, if active. Use this function if the timer is set to use the same time for all `agent`'s.
    SetActiveDuration<public>(Time:float):void = external {}

    # Returns the remaining time (in seconds) on the timer for `Agent`.
    GetActiveDuration<public>(Agent:agent)<transacts>:float = external {}

    # Returns the remaining time (in seconds) on the timer if it is set to be global.
    GetActiveDuration<public>()<transacts>:float = external {}

    # Sets the lap time indicator for `Agent`.
    SetLapTime<public>(Agent:agent):void = external {}

    # Sets the lap time indicator for all `agent`s.
    SetLapTimeForAll<public>(Agent:agent):void = external {}

    # Sets the lap time indicator for all `agent`s.
    SetLapTimeForAll<public>():void = external {}

    # Sets the maximum duration of the timer (in seconds).
    SetMaxDuration<public>(Time:float):void = external {}

    # Returns the maximum duration of the timer (in seconds).
    GetMaxDuration<public>()<transacts>:float = external {}

    # Succeeds if this device is tracking timer state for each individual `agent` independently. Fails if state is being tracked globally for all `agent`'s.
    IsStatePerAgent<public>()<transacts><decides>:void = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `SuccessEvent` | `SuccessEvent<public>:listenable(?agent) = external {}` | Signaled when the timer completes or ends with success. Sends the `agent` that activated the timer, if any. |
| `FailureEvent` | `FailureEvent<public>:listenable(?agent) = external {}` | Signaled when the timer completes or ends with failure. Sends the `agent` that activated the timer, if any. |
| `StartUrgencyModeEvent` | `StartUrgencyModeEvent<public>:listenable(?agent) = external {}` | Signaled when the timer enters *Urgency Mode*. Sends the `agent` that activated the timer, if any. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device for `Agent`. |
| [Disable](Disable.md) | Disables this device for `Agent`. While disabled this device will not receive signals. |
| [Reset](Reset.md) | Resets the timer back to its base time and stops it for `Agent`. |
| [ResetForAll](ResetForAll.md) | Resets the timer back to its base time and stops it for all `agent`s. |
| [Start](Start.md) | Starts the timer for `Agent`. |
| [Pause](Pause.md) | Pauses the timer for `Agent`. |
| [Resume](Resume.md) | Resumes the timer for `Agent`. |
| [Complete](Complete.md) | Completes the timer for `Agent`. |
| [StartForAll](StartForAll.md) | Starts the timer for all `agent`s. |
| [PauseForAll](PauseForAll.md) | Pauses the timer for all `agent`s. |
| [ResumeForAll](ResumeForAll.md) | Resumes the timer for all `agent`s. |
| [CompleteForAll](CompleteForAll.md) | Completes the timer for all `agent`s. |
| [Save](Save.md) | Saves this device's data for `Agent`. |
| [Load](Load.md) | Loads this device's saved data for `Agent`. |
| [ClearPersistenceData](ClearPersistenceData.md) | Clears this device's saved data for `Agent`. |
| [ClearPersistenceDataForAll](ClearPersistenceDataForAll.md) | Clears this device's saved data for all `agent`s. |
| [SetActiveDuration](SetActiveDuration.md) | Sets the remaining time (in seconds) on the timer, if active, on `Agent`. |
| [GetActiveDuration](GetActiveDuration.md) | Returns the remaining time (in seconds) on the timer for `Agent`. |
| [SetLapTime](SetLapTime.md) | Sets the lap time indicator for `Agent`. |
| [SetLapTimeForAll](SetLapTimeForAll.md) | Sets the lap time indicator for all `agent`s. |
| [SetMaxDuration](SetMaxDuration.md) | Sets the maximum duration of the timer (in seconds). |
| [GetMaxDuration](GetMaxDuration.md) | Returns the maximum duration of the timer (in seconds). |
| [IsStatePerAgent](IsStatePerAgent.md) | Succeeds if this device is tracking timer state for each individual `agent` independently. Fails if state is being track |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetMaxDuration / GetActiveDuration / IsStatePerAgent as placed` → `max=60.000000 active=60.000000 perAgent=false`
<!-- CHK:BEGIN -->
