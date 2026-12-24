# event.Await

> Summary: Waits until the next `Signal` and returns the value that was sent. It can only be used inside a `<suspends>` function.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Checks whether an answer arrives within the time limit
quick_answer_component<public> := class<final_super>(component):
    @editable
    LimitSeconds:float = 5.0

    # Signaled by whoever answers
    Answered<public>:event(agent) = event(agent){}
    StartRequested:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        # Start waiting first, then send the signal
        branch:
            RunQuestion()
        StartRequested.Signal()
        Sleep(LimitSeconds + 1.0)

    RunQuestion()<suspends>:void =
        StartRequested.Await()
        MaybeWinner := AwaitAnswer()
        if (Winner := MaybeWinner?):
            Print("answered in time")
        else:
            Print("time is up")

    # The agent who answered, or false when time runs out
    AwaitAnswer()<suspends>:?agent =
        race:
            block:
                Winner := Answered.Await()
                option{Winner}
            block:
                Sleep(LimitSeconds)
                false
```

Use a single `Await()` to wait once and put it in a `loop` to repeat. To compete with a timeout or a cancellation, use `race`. The losing wait is cancelled automatically, so no cleanup code is needed.

## Behavior and notes
Only signals sent after the wait has begun are received. That is why the sample starts the waiting side in a `branch` before calling `StartRequested.Signal()`. In the opposite order it would wait forever for a signal that is already over.

Inside a loop, a `Signal` that arrives while the previous round is waiting in something like `Sleep` is missed too. That is handy for ignoring button mashing, but for something like points, where nothing may be lost, use [Subscribe](Subscribe.md).

## Declaration
```verse
# Suspends the current task until another task calls `Signal`.
# If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
Await<native><override>()<suspends>:t
```

## Related
- [Signals are not queued](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
