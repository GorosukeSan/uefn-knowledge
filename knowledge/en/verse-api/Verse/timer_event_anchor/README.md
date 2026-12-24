# timer_event_anchor

> Summary: An enum that chooses where the time of a `timer` event is counted from, such as "5 seconds after the start" or "5 seconds before the end".
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

Pass it as the second argument of [timer.MakeSecondsEvent](../timer/MakeSecondsEvent.md), or as `?BeginAnchor` and `?EndAnchor` of [timer.MakeIntervalEvent](../timer/MakeIntervalEvent.md).

This is the difference when you pass `5.0` on a timer that counts down from 20 to 0.

| Value | Counted as | Sent when |
| --- | --- | --- |
| `Absolute` | The value of the timer itself | The value reaches 5 (15 seconds after the start) |
| `FromTimerStart` | Seconds passed since the start | The value reaches 15 (5 seconds after the start) |
| `FromTimerEnd` | Seconds left until the end | The value reaches 5 (15 seconds after the start) |

## Which one to choose
A warning with 5 seconds left is `FromTimerEnd`; spawning enemies 10 seconds in is `FromTimerStart`. Both take a positive number whether the timer counts up or down, and the time moves with the start or the end when you change `StartSeconds` or `EndSeconds` later.

Use `Absolute` to match a value shown on screen, as in "when the display reaches 60". It does not move when the length changes. It is also what you get when you leave the anchor out.

This one line makes an event that is sent 5 seconds before the end. The [MakeSecondsEvent sample](../timer/MakeSecondsEvent.md) also shows waiting for it and cleaning up.

```verse
Warning := Match.MakeSecondsEvent(5.0, timer_event_anchor.FromTimerEnd)
```

In the declaration comments, the example for `FromTimerEnd` repeats the text of `FromTimerStart`, but it behaves as in the table above (v44.10).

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

## Related
- [timer](../timer/README.md)
- [timer_event](../timer_event/README.md)
