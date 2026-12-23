# interactable_cooldown

> Summary: Used to set a cooldown when interacted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set a cooldown when interacted.
interactable_cooldown<native><public> := class<concrete>:
    @editable
    # The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone.
    # This is only used if duration is greater than 0.0. Modifying this does not affect the RemainingDuration.
    # When a cooldown starts on the component all other interactions are canceled.
    var Duration<native><public>:float = external {}

    # The remaining cooldown, in seconds, before new interactions can be initiated on this component.
    var<public> RemainingDuration<public>:float = external {}

    # Event which fires when the shared cooldown expires.
    ExpiredEvent<native><public>:listenable(tuple()) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The number of seconds after a successful interaction, before being able to initiate a subsequent interaction for anyone. This is only used if duration is greate |
| `RemainingDuration` | `var<public> RemainingDuration<public>:float = external {}` | The remaining cooldown, in seconds, before new interactions can be initiated on this component. |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(tuple()) = external {}` | Event which fires when the shared cooldown expires. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default values of interactable_cooldown{}` → `default=(duration=0.000000,remaining=0.000000)`

## Specification
- The declaration is `class<concrete>` (digest). Create it with `interactable_cooldown{}`; the defaults are `Duration` = 0.0 and `RemainingDuration` = 0.0 (UEFN editor record). Held in `Cooldown` (`?interactable_cooldown`) of `basic_interactable_component`.
- Right after `Start[]` succeeds with a 5 second setting, `CanInteract[]` fails and `GetRemainingCooldownDurationAffectingAgent` is about 4.9 seconds (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 5 秒のクールダウンが明けたら知らせる
WatchCooldown(C:basic_interactable_component)<suspends>:void =
    if (Cd := C.Cooldown?):
        Cd.ExpiredEvent.Await()
        Print("クールダウン明け")
```
