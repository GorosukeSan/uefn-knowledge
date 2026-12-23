# timer_event_anchor

> Summary: Defines the positional semantics of a time value passed to `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`. Positive values defined from the start or the end of the timer always lie inside its range regardless of Start/End ordering, and move relative to `StartSeconds` or `EndSeconds` if they change while the timer is playing.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4410}
@experimental
# Defines the positional semantics of a time value passed to `timer.MakeSecondsEvent` or `timer.MakeIntervalEvent`. Positive values defined from the start or the end of the timer always lie inside its range regardless of Start/End ordering, and move relative to `StartSeconds` or `EndSeconds` if they change while the timer is playing.
timer_event_anchor<public> := enum:
    # An absolute, constant value. For instance, in a timer that runs from 10.0 -> 20.0, a value of 15.0 is half way.
    Absolute
    # Defines a number of seconds into the timer's range from its `StartSeconds` toward `EndSeconds`.
    # The value moves with `StartSeconds` if `StartSeconds` is changed.
    # For example, a value of 5.0 on a timer that runs from 20.0 -> 0.0 will be hit after the first 5 seconds, with a timer.GetSeconds() value of 15.0
    FromTimerStart
    # Defines a number of seconds into the timer's range from its `EndSeconds` toward `StartSeconds`.
    # The value moves with `StartSeconds` if `StartSeconds` is changed.
    # For example, a value of 5.0 on a timer that runs from 20.0 -> 0.0 will be hit after the first 5 seconds, with a timer.GetSeconds() value of 15.0
    FromTimerEnd
```

- `@available {MinUploadedAtFNVersion := 4410}` (usable in projects uploaded with v44.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
(Unverified)
