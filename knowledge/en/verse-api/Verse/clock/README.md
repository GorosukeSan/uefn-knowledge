# clock

> Summary: The interface for things that answer "what time is it now" in seconds. `SecondsSinceEpochClock` and [timer](../timer/README.md) are clocks.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
You do not create one yourself. You pass one as the `ReferenceClock` of a [timer](../timer/README.md), and `SecondsSinceEpochClock`, which is available everywhere, is usually all you need.

Passing another `timer` ties the two together. Here, pausing `RoundTimer` stops `BonusTimer` as well.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

RunRound()<suspends>:void =
    RoundTimer := timer{ReferenceClock := SecondsSinceEpochClock, EndSeconds := 60.0}
    # Measures time by how far RoundTimer has advanced
    BonusTimer := timer{ReferenceClock := RoundTimer, EndSeconds := 10.0}
    RoundTimer.Play()
    BonusTimer.Play()
    Sleep(3.0)
    # BonusTimer stops along with it
    RoundTimer.Pause()
```

## Behavior and notes
`timer` is `@experimental`, so you cannot use it in a published island (v44.10). `SecondsSinceEpochClock` is not marked that way.

After pausing the `timer` used as the reference, the other one stopped advancing too (v44.00). It is handy when pausing a round should hold every small timer inside it.

`SecondsSinceEpochClock.GetSeconds()` returns the same value as [GetSecondsSinceEpoch](../Verse/GetSecondsSinceEpoch.md).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A clock is an object that represents a current time.
clock<native><public> := interface<computes><epic_internal>:
    @available {MinUploadedAtFNVersion := 4300}
    # Get the current time from this clock
    GetSeconds<public>()<reads>:float
```

## Functions
| Function | Description |
| --- | --- |
| `GetSeconds` | Returns the clock's current time in seconds |

## Related
- [timer](../timer/README.md)
