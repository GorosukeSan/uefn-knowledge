# real_time_clock_device

> Summary: Sends a signal when a real-world date and time is reached.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Use it to change an island at a real-world time, such as an event that starts on Saturday at 8 PM. For time since the game started, use [timer_device](../timer_device/README.md) or `Sleep`. [Real time and schedules](../../../uefn/02_SceneGraphDesign/RealTimeClockAndSchedule.md) shows how to calculate dates in Verse.

## How to use it
This example opens the venue at the chosen time. On an island that starts after that time, the door is open as well.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

event_opening_device := class(creative_device):

    @editable
    Clock:real_time_clock_device = real_time_clock_device{}

    @editable
    VenueDoor:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        Clock.Disable()
        race:
            Clock.TimeReachedEvent.Await()
            Clock.EnablingAfterTimeReachedEvent.Await()
            block:
                # Enable it once the events are being awaited
                Clock.Enable()
                Sleep(Inf)
        VenueDoor.Disable()
```

People join at different times, so consider both an island running at that very moment and one that starts later. The first gets `TimeReachedEvent`. The second gets `EnablingAfterTimeReachedEvent` when you call `Enable`. With only one of them, the door would stay closed on islands that start late.

The `race` moves on with whichever comes first. If the device is enabled before your code is waiting, the signal is lost, so call `Disable` first and `Enable` once everything is waiting. The last branch does that, and its `Sleep(Inf)` keeps that branch from finishing first.

## Behavior and notes
- Set the time with *Year*, *Month*, *Day*, *Hour* and *Minute*. **The only time zone is GMT**, so convert your local time first: 8 PM in Tokyo is 11:00. The default is midnight on January 1, 2021, which counts as already past if you leave it unchanged.
- If the time has not come yet, `Enable` sends `EnablingBeforeTimeReachedEvent`. Use it to put up a "not open yet" sign.
- If you also set *Duration Type* and *Duration Value*, `DurationElapsedEvent` arrives when that time has passed. The type defaults to *Instant*, so change it to minutes, hours or days. Use it to close the door at the end of the event.

## Declaration
```verse
# Used to trigger in game events based on real world time.
real_time_clock_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the optional second *Duration* time has been reached.
    DurationElapsedEvent<public>:listenable(tuple()) = external {}

    # Signaled when the target time is reached.
    TimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled after the target time has been reached.
    EnablingAfterTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Signaled when this device is enabled before the target time has been reached.
    EnablingBeforeTimeReachedEvent<public>:listenable(tuple()) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `DurationElapsedEvent` | `listenable(tuple())` | Arrives when the optional *Duration* has passed. |
| `TimeReachedEvent` | `listenable(tuple())` | Arrives when the target time is reached. |
| `EnablingAfterTimeReachedEvent` | `listenable(tuple())` | Arrives when the device is enabled after the target time. |
| `EnablingBeforeTimeReachedEvent` | `listenable(tuple())` | Arrives when the device is enabled before the target time. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables the device. |
| `Disable` | Disables the device. |
