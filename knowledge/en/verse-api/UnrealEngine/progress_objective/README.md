# progress_objective

> Summary: A goal that advances by a number, such as "collect 10". It completes by itself when the number is reached.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Progression`

## When to use it
For a goal that only counts, this is enough and you do not need to extend [objective](../../Verse/objective/README.md). If people take part and receive rewards, put it in `Objective` on a [basic_quest](../basic_quest/README.md).

## How to use it
This adds one for each coin and reports when ten have been collected.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

coin_goal := class:
    Goal:progress_objective = progress_objective{RequiredProgress := 10.0}

    Start():void =
        Goal.Activate()

    AddCoin():void =
        Goal.SetProgress(Goal.Progress + 1.0)

    WaitUntilDone()<suspends>:void =
        Goal.CompleteEvent.Await()
        Print("All collected")
```

`SetProgress` takes the new value, not the amount to add. To advance by one, pass the current `Progress` plus one.

## Behavior and notes
### Values stay in range
Passing too much to `SetProgress` stops at `RequiredProgress`, and a negative value stops at 0, so you do not have to guard against counting too far.

`NaN`, however, moved the goal all the way to completion (v44.00). Before passing the result of a division, make sure you did not divide by zero.

### It advances before it starts
`SetProgress` works even before `Activate`, and reaching the target completes the goal. Calling `Activate` on a goal that finished this way succeeds, but it stays `Complete` (v44.00). If you do not want to count things picked up beforehand, check that `State` is `Active` first.

### It can go back
Lowering the value of a completed goal returns it to `Active` (v44.00). If you give a reward from this goal's `CompleteEvent`, the goal can complete again and pay twice. Inside a `basic_quest`, the quest completes only once, so its rewards are given once.

### Changing the target
Lowering the target with `SetRequiredProgress` to the current progress or below also lowers `Progress` to the new target and completes the goal on the spot. According to the digest, `ProgressEvent` fires as well when `Progress` is cut down. A negative or `NaN` target becomes 0. If you reduce it to match the number of players, make sure it is a good moment to finish. A goal whose target is 0 is complete from the start.

## Declaration
```verse
# Tracks numeric progress toward a required threshold; complete when `Progress >= RequiredProgress`.
# A commanded `Complete()` succeeds at any progress and does not advance it.
progress_objective<native><public> := class((/Verse.org:)Progression.objective):
    # Returns progress in `"X / Y"` format.
    GetProgress<override><native><final>()<reads>:message

    # Sets current progress, clamped to `[0, RequiredProgress]`.
    SetProgress<native><final><public>(InProgress:float)<transacts>:void

    # Sets the target progress; a negative or NaN value becomes `0`.
    # Lowering it below `Progress` re-clamps `Progress` to the new target and fires `ProgressEvent`.
    SetRequiredProgress<native><final><public>(InRequiredProgress:float)<transacts>:void

    # Current progress toward `RequiredProgress`; an authored value is clamped to `[0, RequiredProgress]` at activation.
    # Write it with `SetProgress`.
    var<private> Progress<native><public>:float = external {}

    # Target progress for completion; an authored value is not clamped, and `0` reads complete from activation.
    # Write it with `SetRequiredProgress`.
    var<private> RequiredProgress<native><public>:float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Progress` | `float` | Current progress. Change it with `SetProgress` |
| `RequiredProgress` | `float` | The value needed to complete. Change it with `SetRequiredProgress` |

## Functions
| Function | Description |
| --- | --- |
| `SetProgress` | Sets the progress to the given value |
| `SetRequiredProgress` | Changes the target |
| `GetProgress` | Returns a `message` such as "3 / 10" |

## Related
- [basic_quest](../basic_quest/README.md)
- [objective](../../Verse/objective/README.md)
- [objective_state](../../Verse/objective_state/README.md)
