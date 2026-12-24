# interactable_duration

> Summary: Used to set an interaction duration.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Used to set an interaction duration.
interactable_duration<native><public> := class<concrete>:
    # The number of seconds an agent must spend interacting with the object to successfully complete an interaction.
    # 0.0 or less results in an immediate successful interaction.
    # If set during an interaction, the value given will be used for the next interaction and the remaining duration will be updated subtracting the new given value with the current time elapsed.
    # If the subtraction were zero or less it will immediately conclude.
    var InteractDuration<public>:float = external {}

    # The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions.
    # If this changes to a value less than the current number of active interactions, those interactions are not canceled but new interactions will not start.
    var MaxSimultaneousInteractors<public>:?int = external {}

    # Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
    GetRemainingInteractDurationForAgent<final><native><public>(Agent:agent)<decides><reads>:float

    # Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.
    SetRemainingInteractDurationForAgent<final><native><public>(Agent:agent, RemainingDuration:float)<transacts>:void
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `InteractDuration` | `var InteractDuration<public>:float = external {}` | The number of seconds an agent must spend interacting with the object to successfully complete an interaction. 0.0 or less results in an immediate successful in |
| `MaxSimultaneousInteractors` | `var MaxSimultaneousInteractors<public>:?int = external {}` | The max number of simultaneous interactors. A value of false is unlimited.  This value represents how many agents may have active interactions. If this changes |

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetRemainingInteractDurationForAgent](GetRemainingInteractDurationForAgent.md) | Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this comp |
| [SetRemainingInteractDurationForAgent](SetRemainingInteractDurationForAgent.md) | Sets an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this compone |

## Behavior in the editor
- v44.00: `Defaults of interactable_duration{}` → `default=(duration=0.000000,maxSimul=none)`

## Specification
- Create it with `interactable_duration{}` (all fields have defaults with `<concrete>`). The defaults are `InteractDuration` = 0.0 and `MaxSimultaneousInteractors` = unset (UEFN editor record).
- `Start[]` from Verse advances to success without waiting for the hold (UEFN editor record: even with a 2 second setting it had already succeeded 0.1 seconds after `Start[]`). This setting takes effect when a player actually interacts.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Hold for 2 seconds, one person at a time
MakeHold():interactable_duration =
    interactable_duration{InteractDuration := 2.0, MaxSimultaneousInteractors := option{1}}

# Change the settings later
ShortenHold(D:interactable_duration)<transacts>:void =
    set D.InteractDuration = 0.5
    set D.MaxSimultaneousInteractors = false
```
