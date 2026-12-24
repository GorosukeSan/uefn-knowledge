# objective
> Summary: The base class for a trackable goal such as "collect 5" or "hold the point". It has a lifecycle: start, stop, complete.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Progression`

## When to use it
If the goal only counts a number, look at `progress_objective` before writing your own. Set `RequiredProgress`, call `SetProgress`, and it completes by itself when the target is reached.

Write your own subclass when the end condition is not a number, or when you want a condition for starting. If people join it and receive rewards, use a [quest](../quest/README.md) or `basic_quest`.

## How to use it
A goal that completes when three kinds of relic are collected. The same relic is not counted twice.

(type-checked, v44.10)
```verse
using { /Verse.org/Progression }

relic_kind := enum:
    Sun
    Moon
    Star

StartText<localizes>:message = "0 / 3"
RelicProgress<localizes>(Found:int, Goal:int):message = "{Found} / {Goal}"

relic_objective := class(objective):
    Goal:int = 3
    var Found:[]relic_kind = array{}
    var ProgressText:message = StartText

    GetProgress<override>()<reads>:message =
        ProgressText

    AddRelic(Kind:relic_kind):void =
        if:
            State <> objective_state.Complete
            not Found.Find[Kind]
        then:
            set Found += array{Kind}
            set ProgressText = RelicProgress(Found.Length, Goal)
            SignalProgressEvent()
            if (Found.Length >= Goal):
                Complete(succeed_objective_reason{})
```

`GetProgress` returns a `message` for display. It is a `<reads>` function, so text with numbers in it cannot be built inside; build it when the goal advances and keep it in a variable. `SignalProgressEvent` can only be called from inside a subclass, so the function that advances the goal belongs here too.

## State changes
A new objective is `Inactive`. `Activate` makes it `Active`, `Deactivate` returns it to `Inactive`, and `Complete` makes it `Complete`.

| Call | Result (v44.00) |
| --- | --- |
| `Activate` on a running objective | Error |
| `Activate` on a completed objective | Error. It stays `Complete` |
| `Deactivate` on an objective that is not running | Error |
| `Complete` on an objective never started | Succeeds |
| `Complete` on a completed objective | Succeeds again, and `OnComplete` is called again |

The last row is the trap. If `OnComplete` hands out a reward, it is given twice. Check that `State` is not `Complete` first, as the example does.

## Refusing a start, stop or completion
Override `CanActivate`, `CanDeactivate` or `CanComplete` and return errors to refuse the matching operation. Your errors come back as the return value of `Activate` and so on.

They are `<reads>`, so they only check. Code that changes values goes into `OnActivate`, `OnDeactivate` and `OnComplete`, which are called after success. [objective_error](../objective_error/README.md) shows how to write one.

## Behavior and notes
`Activate`, `Deactivate` and `Complete` do not fail; they return a `result`. You cannot use them directly as an `if` condition, so check with `Goal.Activate().GetSuccess[]`.

`Complete` checks `CanComplete`, sets `State` to `Complete`, and then calls `OnComplete`. If `CanComplete` refuses, `State` does not change and `OnComplete` is not called. `CompleteEvent` arrives only after the code that called `Complete` has finished, so on the next line it has not arrived yet (v44.00).

The reason passed to `Complete` reaches `OnComplete` and `CompleteEvent` unchanged. [complete_objective_reason](../complete_objective_reason/README.md) explains success and failure.

## Declaration
```verse
# A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives.
# * Eliminate 10 enemies: one counter that completes at its target.
# * Hold the point for 60 seconds: time accumulated while a condition holds.
# * Clear the dungeon: nested objectives that complete in sequence or together.
objective<native><public> := class<abstract><castable><unique>:
    # This objective's lifecycle state.
    var<private> State<native><public>:objective_state = external {}

    # Returns a `message` describing progress, for example `"3 / 10"`.
    GetProgress<native><native_callable><public>()<reads>:message

    # Signals `ProgressEvent`.
    SignalProgressEvent<native><final><protected>()<transacts>:void

    # Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors `CanActivate` returned.
    Activate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be activated; the default succeeds.
    # Veto by returning errors.
    CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective starts.
    OnActivate<native><native_callable><protected>()<transacts>:void

    # Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned.
    Deactivate<native><final><public>()<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be deactivated; the default succeeds.
    # Veto by returning errors.
    CanDeactivate<native><native_callable><public>()<reads>:result(void, []objective_error)

    # Called when this objective stops.
    OnDeactivate<native><native_callable><protected>()<transacts>:void

    # Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
    Complete<native><final><public>(Reason:complete_objective_reason)<transacts>:result(void, []objective_error)

    # Succeeds if this objective may be completed for `Reason`; the default succeeds.
    # Veto by returning errors.
    CanComplete<native><native_callable><public>(Reason:complete_objective_reason)<reads>:result(void, []objective_error)

    # Called after this objective is complete, possibly more than once.
    OnComplete<native><native_callable><protected>(Reason:complete_objective_reason)<transacts>:void

    # Signaled when this objective completes.
    CompleteEvent<native><final><public>:listenable(objective_complete_event_data) = external {}

    # Signaled when this objective's progress changes.
    ProgressEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is activated.
    ActivateEvent<native><final><public>:listenable(objective) = external {}

    # Signaled when this objective is deactivated.
    DeactivateEvent<native><final><public>:listenable(objective) = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `State` | `objective_state` | Current state. Change it with `Activate` and the other functions. |
| `ActivateEvent` | `listenable(objective)` | Sends this objective when it starts. |
| `DeactivateEvent` | `listenable(objective)` | Sends this objective when it stops. |
| `ProgressEvent` | `listenable(objective)` | Sends this objective when progress changes. |
| `CompleteEvent` | `listenable(objective_complete_event_data)` | Sends the objective and the reason when it completes. |

## Functions
| Function | Description |
| --- | --- |
| `Activate` | Starts the objective. |
| `Deactivate` | Stops the objective. |
| `Complete` | Completes the objective with a reason. |
| `GetProgress` | Returns a `message` describing progress. Meant to be overridden. |
| `SignalProgressEvent` | Signals `ProgressEvent`. Call it from a subclass. |
| `CanActivate`, `CanDeactivate`, `CanComplete` | Answer whether the operation is allowed. Return errors to refuse. |
| `OnActivate`, `OnDeactivate`, `OnComplete` | Called afterwards. Meant to be overridden. |

## Related
- [quest](../quest/README.md)
- [progress_objective](../../UnrealEngine/progress_objective/README.md)
- [objective_state](../objective_state/README.md)
- [objective_complete_event_data](../objective_complete_event_data/README.md)
- [Paid items and quests](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
