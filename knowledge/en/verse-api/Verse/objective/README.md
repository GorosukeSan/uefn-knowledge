# objective

> Summary: A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives. * Eliminate 10 enemies: one counter that completes at its target. * Hold the point for 60 seconds: time accumulated while a condition holds. * Clear the dungeon: nested objectives that complete in sequence or together.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Progression`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A unit of trackable work with an `Inactive`, `Active` and `Complete` lifecycle. Use it for anything from an objective that simply tracks a number to a complex nested objective made of other objectives.
# * Eliminate 10 enemies: one counter that completes at its target.
# * Hold the point for 60 seconds: time accumulated while a condition holds.
# * Clear the dungeon: nested objectives that complete in sequence or together.
objective<native><public> := class<abstract><castable><unique>:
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
