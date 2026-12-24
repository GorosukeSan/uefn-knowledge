# awaitable

> Summary: The common type of everything you can wait for with `Await()`. Both events and code started with `spawn` (a `task`) qualify.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Concurrency`

## When to use it
Use it as the parameter type of a function that waits for something to finish. With `awaitable(int)`, the caller can pass an `event(int)` to wait for the next signal, or a `task(int)` to wait for a computation. If you also need to subscribe, use [listenable](../listenable/README.md).

It requires `using { /Verse.org/Concurrency }`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

result_waiter_component<public> := class<final_super>(component):
    ScoreSent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        # Waiting for a task
        Calculated := AwaitWithin(spawn{Calculate()}, 3.0)
        if (Value := Calculated?):
            Print("calculated: {Value}")
        # Waiting for an event
        Received := AwaitWithin(ScoreSent, 10.0)
        if (Value := Received?):
            Print("received: {Value}")

    # Returns false if no value arrives in time
    AwaitWithin(Source:awaitable(int), LimitSeconds:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()
                option{Value}
            block:
                Sleep(LimitSeconds)
                false

    Calculate()<suspends>:int =
        Sleep(1.0)
        42
```

## Behavior and notes
The same `Await()` waits differently depending on what is behind it. An event waits for the next signal after the wait began. A `task` waits until the code finishes, and returns at once if it already has.

A function that takes an `awaitable` should therefore not assume that waiting twice yields a new value. With a `task`, the second call immediately returns the same value (v44.00).

## Declaration
```verse
# A parametric interface implemented by events with a `payload` that can be waited on. Matched with `signalable.`
awaitable<public>(payload:type) := interface:
    (/Verse.org/Concurrency/awaitable:)Concurrency_awaitable_Variance<private>():tuple(payload) = external {}

    # Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
    Await<public>()<suspends>:payload
```

## Functions
| Function | Description |
| --- | --- |
| `Await` | Waits for the signal or the end of the task and returns its value |
