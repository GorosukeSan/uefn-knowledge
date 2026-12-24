# Simulation.Sleep

> Summary: Waits a number of seconds, then continues with the next line. Only the code that calls it waits; everything else keeps running.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
Call it inside a `<suspends>` function, as in this countdown.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

CountDown(Seconds:int)<suspends>:void =
    for (Passed := 0..Seconds - 1):
        Print("{Seconds - Passed}")
        Sleep(1.0)
    Print("Go")
```

Where you cannot add `<suspends>`, such as in a button event handler, start it separately with `spawn{CountDown(10)}`.

## Special values
| Value | What happens |
| --- | --- |
| `0.0` | Waits for the next frame, about 0.033 seconds (v44.00) |
| Negative | Continues without waiting |
| `Inf` | Waits forever, until something such as `race` cancels it |

Put `Sleep(0.0)` in a `loop` that does something every frame.

## Behavior and notes
- It waits in whole frames, so it is not exact. `Sleep(1.5)` took about 1.51 seconds (v44.00). The error adds up over many calls, so measure long times with the difference between two [GetSimulationElapsedTime](GetSimulationElapsedTime.md) calls.
- Players can leave and objects can disappear while you wait. Check again before using them.

## Declaration
```verse
# Waits specified number of seconds and then resumes. If `Seconds` = 0.0 then it waits until next tick/frame/update. If `Seconds` = Inf then it waits forever and only calls back if canceled - such as via `race`. If `Seconds` < 0.0 then it completes immediately and does not yield to other aysnc expressions.
# Waiting until the next update (0.0) is especially useful in a loop of a coroutine that needs to do some work every update and this yields to other coroutines so that it doesn't hog a processor's resources.
# Waiting forever (Inf) will have any expression that follows never be evaluated. Occasionally it is desireable to have a task never complete such as the last expression in a `race` subtask where the task must never win the race though it still may be canceled earlier.
# Immediately completing (less than 0) is useful when you want programmatic control over whether an expression yields or not.
Sleep<native><public>(Seconds:float)<suspends>:void
```

## Related
- [GetSimulationElapsedTime](GetSimulationElapsedTime.md)
- [Same-frame processing order and when to use Sleep](../../../uefn/01_VerseLanguage/FrameTimingAndSleep.md)
- [Using race / sync / branch and where they bite](../../../uefn/01_VerseLanguage/RaceSyncBranch.md)
