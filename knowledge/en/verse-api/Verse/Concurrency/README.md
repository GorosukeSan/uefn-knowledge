# Concurrency (module-level functions and values)

> Summary: The module for things you can wait on: `awaitable` and `task`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Concurrency`

## awaitable()
`awaitable()` is a short way to write an [awaitable](../awaitable/README.md) that carries no value. As the parameter of a function that only needs to know when something finishes, it accepts both an event and a spawned task.

(type-checked, v44.10)
```verse
using { /Verse.org/Concurrency }
using { /Verse.org/Simulation }

# Waits until it finishes, but no longer than TimeoutSeconds
WaitAtMost(Work:awaitable(), TimeoutSeconds:float)<suspends>:void =
    race:
        Work.Await()
        Sleep(TimeoutSeconds)

PlayIntro()<suspends>:void =
    Sleep(5.0)

StartGame()<suspends>:void =
    Intro := spawn{PlayIntro()}
    WaitAtMost(Intro, 3.0)
    Print("start")
```

On a timeout, only the waiting ends. `PlayIntro` itself keeps running to its end.

## Related
- [awaitable](../awaitable/README.md)
- [task](../task/README.md)
- [Using race / sync / branch and where they bite](../../../uefn/01_VerseLanguage/RaceSyncBranch.md)
