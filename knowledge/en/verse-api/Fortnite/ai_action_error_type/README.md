# ai_action_error_type

> Summary: Why an action by a guard NPC failed: attacking, jumping, reviving and so on.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## How to use it
The actions on [guard_actions_component](../guard_actions_component/README.md) return `result(void, ai_action_error_type)`. This waits a little only when the attack could not start.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AttackOnce(Actions:guard_actions_component, Enemy:entity)<suspends>:void =
    Attack := Actions.Attack(Enemy)
    if (Attack.GetError[] = ai_action_error_type.Disallowed):
        Sleep(1.0)
```

`Disallowed` means the action was refused before it began. A guard can only attack a target it has noticed. When an attack could not start, leave a gap before trying again instead of repeating it without pause.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
    # The action has failed during its execution.
    Failure
    # The action has been canceled before completion.
    Canceled
    # The action was not allowed to start.
    Disallowed
```

## Values
| Value | Meaning |
| --- | --- |
| `Failure` | It started but failed |
| `Canceled` | It was cancelled before it finished |
| `Disallowed` | It was not allowed to start |

## Related
- [guard_actions_component](../guard_actions_component/README.md)
