# task

> Summary: Represents code started with `spawn`. `Await()` waits for it to finish and gives you the result.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Concurrency`

## When to use it
Use it to start something now and collect the result later, for example to prepare something heavy in the background while an effect plays, and go on once both are done.

If you only want to run two things together and wait for both, `sync` is shorter; if the first one to finish is enough, use `race`. You need a `task` when the place that starts the work and the place that waits are apart.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

# Prepares the next stage while an intro plays
stage_loader_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        # Start without waiting
        Preparing := spawn{PrepareStage(2)}
        PlayIntro()
        # Returns at once if it has already finished
        ObjectCount := Preparing.Await()
        Print("stage ready: {ObjectCount} objects")

    PlayIntro()<suspends>:void =
        Sleep(3.0)

    PrepareStage(Level:int)<suspends>:int =
        Sleep(2.0)
        Level * 10
```

## Behavior and notes
`Await()` returns the result immediately if the work has already finished. You get the same value however often you call it and from wherever you wait. Unlike with an event, you cannot miss it by waiting too late.

The v44.10 digest has no function to stop a task from outside. Cutting off `Await()` with a `race` only stops the waiting; the work runs to the end. If you need to stop it midway, write a function that races the work against a cancel `event`, and `spawn` that.

Spawned code does not stop when the code that started it is cancelled. To end it together with the component, use `branch` inside `OnSimulate` and keep `OnSimulate` waiting, for example with `Sleep(Inf)` as its last line.

If `OnSimulate` finishes first, whether the `branch` keeps running depends on the Use Verse VM setting (v44.10). With it off, the branch stops when the function that contains it returns. With it on, it runs until the task that called that function ends.

## Declaration
```verse
task<native><public>(t:type) := class<abstract><final>(awaitable(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Concurrency/task:)Concurrency_task_Variance_Inherited<private>():tuple(t) = external {}

    (/Verse.org/Concurrency/task:)Concurrency_task_Variance<private>():tuple(t) = external {}

    Await<native><override>()<suspends>:t
```

## Functions
| Function | Description |
| --- | --- |
| `Await` | Waits until the code finishes and returns its result |

## Related
- [Meaning of event and task](../../../uefn/01_VerseLanguage/EventAndTaskSemantics.md)
- [spawn](../../../verse-language/spawn.md)
