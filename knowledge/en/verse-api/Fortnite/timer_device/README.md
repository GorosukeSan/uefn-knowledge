# timer_device

> Summary: A timer for countdowns and for measuring how long something takes. The device also handles the on-screen display.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it when players should see a time limit, such as "reach the goal within 30 seconds". The device counts and displays the time, so Verse only has to start and stop it.

For a short wait nobody sees, `Sleep` is enough. Verse also has a `timer`, but in v44.00 it is experimental and cannot be published, so use this device on islands you publish ([timer and playable](../../../uefn/01_VerseLanguage/TimerAndPlayable.md)).

## How to use it
This example starts a 30-second challenge with a button and counts it as a success when the goal trigger is touched.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

time_trial_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    GoalTrigger:trigger_device = trigger_device{}

    @editable
    Timer:timer_device = timer_device{}

    @editable
    LimitSeconds:float = 30.0

    var IsRunning:logic = false

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Timer.SetMaxDuration(LimitSeconds)
        set Subscriptions = array:
            StartButton.InteractedWithEvent.Subscribe(OnStartPressed)
            GoalTrigger.TriggeredEvent.Subscribe(OnGoalReached)
            Timer.FailureEvent.Subscribe(OnFailure)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStartPressed(Agent:agent):void =
        # Clear the time left from the last attempt first
        Timer.Reset()
        Timer.Start()
        set IsRunning = true

    OnGoalReached(MaybeAgent:?agent):void =
        if (IsRunning?):
            # Stop the clock. This code decides the success
            Timer.Pause()
            set IsRunning = false
            Print("Success")

    OnFailure(MaybeAgent:?agent):void =
        set IsRunning = false
        Print("Failed")
```

Set the length with `SetMaxDuration`, go back to the beginning with `Reset`, then call `Start`. `Reset` keeps the time left from the last attempt from carrying over. `IsRunning` remembers whether an attempt is under way, so touching the goal before the start does not count as a success. When the goal is reached, `Pause` stops the clock and the success is handled right there.

Everyone shares one clock, so this example is for one challenger at a time. If someone else presses the button during an attempt, it starts over, and anyone who touches the goal makes it a success.

Whether `SuccessEvent` or `FailureEvent` arrives when the time runs out depends on *Success on Timer End* in the Details panel. By default it is success. This example treats running out of time as a failure, so turn it off.

There is also `Complete`, which ends the timer early. With the default settings, calling it after `Start` sent `SuccessEvent` once (v43.12).

### Adding or removing time
There is no "add" function, so read the value, change it and set it again.

```verse
# Add 5 seconds to the remaining time
Timer.SetActiveDuration(Timer.GetActiveDuration() + 5.0)
```

`SetActiveDuration` changes only the time left now, not the length set with `SetMaxDuration`. To stop the clock during a cutscene, use `Pause` and `Resume`.

### Separate times per player
By default everyone shares one time. In that state `GetActiveDuration(Agent)` returned the same value as the shared one (v44.00). Set *Applies To* in the Details panel to per player, then use the overloads that take an `Agent`, such as `Start(Agent)`. `IsStatePerAgent[]` tells you which setting is active.

## Behavior and notes
- `Reset` goes back to the length of `SetMaxDuration`. A timer started with 10 seconds left returned to its full 60 seconds (v44.00). If every attempt should last 10 seconds, set `SetMaxDuration` to 10.
- Calling `Start` while the device was disabled did not make the time go down (v44.00). Call `Enable` first.
- Use the events, not the remaining time, to tell whether the timer has ended. When a timer with 10 seconds left was started and ended with `CompleteForAll`, `SuccessEvent` arrived, but the remaining time still read 10 seconds, not 0 (v44.00).
- The events send `?agent`. A timer started with `Start()` may have no activating player, so unwrap it with `?` before use.
- In `SetActiveDuration(Time, Agent)` the time comes first, unlike the other functions that take an `Agent` first.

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
| Field | Type | Description |
| --- | --- | --- |
| `SuccessEvent` | `listenable(?agent)` | Signaled when the timer completes or ends with success. Sends the `agent` that activated the timer, if any. |
| `FailureEvent` | `listenable(?agent)` | Signaled when the timer completes or ends with failure. Sends the `agent` that activated the timer, if any. |
| `StartUrgencyModeEvent` | `listenable(?agent)` | Signaled when the timer enters *Urgency Mode*. Sends the `agent` that activated the timer, if any. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device for `Agent`. |
| `Disable` | Disables this device for `Agent`. While disabled this device will not receive signals. |
| `Reset` | Resets the timer back to its base time and stops it for `Agent`. |
| `ResetForAll` | Resets the timer back to its base time and stops it for all `agent`s. |
| `Start` | Starts the timer for `Agent`. |
| `Pause` | Pauses the timer for `Agent`. |
| `Resume` | Resumes the timer for `Agent`. |
| `Complete` | Completes the timer for `Agent`. |
| `StartForAll` | Starts the timer for all `agent`s. |
| `PauseForAll` | Pauses the timer for all `agent`s. |
| `ResumeForAll` | Resumes the timer for all `agent`s. |
| `CompleteForAll` | Completes the timer for all `agent`s. |
| `Save` | Saves this device's data for `Agent`. |
| `Load` | Loads this device's saved data for `Agent`. |
| `ClearPersistenceData` | Clears this device's saved data for `Agent`. |
| `ClearPersistenceDataForAll` | Clears this device's saved data for all `agent`s. |
| `SetActiveDuration` | Sets the remaining time (in seconds) on the timer, if active, on `Agent`. |
| `GetActiveDuration` | Returns the remaining time (in seconds) on the timer for `Agent`. |
| `SetLapTime` | Sets the lap time indicator for `Agent`. |
| `SetLapTimeForAll` | Sets the lap time indicator for all `agent`s. |
| `SetMaxDuration` | Sets the maximum duration of the timer (in seconds). |
| `GetMaxDuration` | Returns the maximum duration of the timer (in seconds). |
| `IsStatePerAgent` | Succeeds if this device is tracking timer state for each individual `agent` independently. Fails if state is being tracked globally for all `agent`'s. |

## Related
- [Time a run and keep each player's personal best](../../../uefn/06_Samples/TimeAttack.md)
