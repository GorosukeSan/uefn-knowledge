# playable_stop_reason

> Summary: Why a [playable](../playable/README.md) stopped. It arrives from `StopEvent` on a [timer](../timer/README.md) and separates "time ran out" from "stopped early".
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Split it with `case`. Values may be added later (`enum<open>`), so the code does not compile without the `_` branch.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# True when finished in time. Waits until someone calls Stop()
AwaitChallenge(Limit:timer)<suspends>:logic =
    Limit.Play()
    case (Limit.StopEvent.Await()):
        playable_stop_reason.Explicit => true
        playable_stop_reason.Finished => false
        _ => false
```

It is useful when only one of the two should have a result, such as "time ran out means failure, stopped early means success".

The `timer` and `playable` that send it are `@experimental`, so you cannot use them in a published island (v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Enum used to describe why a playable stopped.
playable_stop_reason<public> := enum<open>:
    # Stopped because Stop() was called.
    Explicit
    # Stopped when naturally finished.
    Finished
```

## Values
| Value | Meaning |
| --- | --- |
| `Explicit` | It stopped because `Stop()` was called |
| `Finished` | It ran to the end |
