# timer_event

> Summary: Represents an event that is created through either `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`, to be triggered when the requisite time is reached.Such events provide the precise time of the timer (synchronized with `timer.GetSeconds()` at the point of `Signal`), and are both `cancelable` and `listenable`. Cancelling stops further signals. Events remain registered with a timer until canceled, even after a timer is stopped.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Represents an event that is created through either `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`, to be triggered when the requisite time is reached.Such events provide the precise time of the timer (synchronized with `timer.GetSeconds()` at the point of `Signal`), and are both `cancelable` and `listenable`.
# Cancelling stops further signals. Events remain registered with a timer until canceled, even after a timer is stopped.
timer_event<public> := class<abstract><internal>(cancelable, event(float)):
    # Stop this event from being signaled any more.
    Cancel<override>()<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description (digest) |
| --- | --- |
| [Cancel](Cancel.md) | Stop this event from being signaled any more. |

## Behavior in the editor
(Unverified)
