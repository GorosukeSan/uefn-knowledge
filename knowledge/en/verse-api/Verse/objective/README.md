# objective

> Summary: A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives. * Eliminate 10 enemies: one counter that completes at its target. * Hold the point for 60 seconds: time accumulated while a condition holds. * Clear the dungeon: nested objectives that complete in sequence or together.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Progression`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `State` | `var<private> State<native><public>:objective_state = external {}` | This objective's lifecycle state. |
| `CompleteEvent` | `CompleteEvent<native><final><public>:listenable(objective_complete_event_data) = external {}` | Signaled when this objective completes. |
| `ProgressEvent` | `ProgressEvent<native><final><public>:listenable(objective) = external {}` | Signaled when this objective's progress changes. |
| `ActivateEvent` | `ActivateEvent<native><final><public>:listenable(objective) = external {}` | Signaled when this objective is activated. |
| `DeactivateEvent` | `DeactivateEvent<native><final><public>:listenable(objective) = external {}` | Signaled when this objective is deactivated. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetProgress](GetProgress.md) | Returns a `message` describing progress, for example `"3 / 10"`. |
| [SignalProgressEvent](SignalProgressEvent.md) | Signals `ProgressEvent`. |
| [Activate](Activate.md) | Starts this objective; returns an error when it is already running or its type refuses to start it, otherwise the errors |
| [CanActivate](CanActivate.md) | Succeeds if this objective may be activated; the default succeeds. Veto by returning errors. |
| [OnActivate](OnActivate.md) | Called when this objective starts. |
| [Deactivate](Deactivate.md) | Stops this objective; returns an error when it is not running, otherwise the errors `CanDeactivate` returned. |
| [CanDeactivate](CanDeactivate.md) | Succeeds if this objective may be deactivated; the default succeeds. Veto by returning errors. |
| [OnDeactivate](OnDeactivate.md) | Called when this objective stops. |
| [Complete](Complete.md) | Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors |
| [CanComplete](CanComplete.md) | Succeeds if this objective may be completed for `Reason`; the default succeeds. Veto by returning errors. |
| [OnComplete](OnComplete.md) | Called after this objective is complete, possibly more than once. |

## Specification (declarations)
- State transitions (editor record): a new objective is `Inactive`. After `Activate` it is `Active`, and `Deactivate` returns it to `Inactive`. After `Complete` it is `Complete`. `Complete` while not started also makes it `Complete`.

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

kill_goal := class(objective):
    var Kills:int = 0
    GetProgress<override>()<reads>:message = KillProgress

KillProgress<localizes>:message = "kills"

Watch(O:objective):void =
    O.CompleteEvent.Subscribe(OnDone)

OnDone(D:objective_complete_event_data):void =
    if (succeed_objective_reason[D.Reason]):
        Print("goal done")
```
