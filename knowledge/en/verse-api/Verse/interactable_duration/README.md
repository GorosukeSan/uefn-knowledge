# interactable_duration

> Summary: The [basic_interactable_component](../basic_interactable_component/README.md) setting that turns a press into a hold. It sets how long to hold and how many people can hold at once.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it when the time spent should be a risk, as with opening a chest or rescuing a teammate. At `0.0` or less, a press succeeds at once.

## How to use it
Put it in `InteractableDuration` on the `basic_interactable_component`. Its values can change later, so an upgrade can make things open faster.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach next to a basic_interactable_component with InteractableDuration set
quick_hands_component<public> := class<final_super>(component):
    # Halves the hold time
    Halve<public>():void =
        if (Hold := Entity.GetComponent[basic_interactable_component].InteractableDuration?):
            set Hold.InteractDuration = Hold.InteractDuration * 0.5
```

To shorten it only for one person who is holding, set their remaining seconds with `SetRemainingInteractDurationForAgent`.

## Behavior and notes
- Changing `InteractDuration` during a hold sets the remaining time to the new length minus the time already held. At 0 or less, it succeeds on the spot.
- Lowering `MaxSimultaneousInteractors` does not cancel people who are already holding. It only stops new ones. `false` means no limit.
- `GetRemainingInteractDurationForAgent[]` fails for anyone who is not holding.
- `Start[]` called from code goes straight to success without waiting for the hold (v44.00). With 3 seconds set, it was already over after 0.5 seconds and the remaining time could not be read. Test holds by actually pressing the button.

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
| Field | Type | Description |
| --- | --- | --- |
| `InteractDuration` | `float` | Seconds to hold. `0.0` or less succeeds at once |
| `MaxSimultaneousInteractors` | `?int` | How many people can hold at once. `false` means no limit |

## Functions
| Function | Description |
| --- | --- |
| `GetRemainingInteractDurationForAgent` | Returns the remaining seconds for someone holding. Fails otherwise |
| `SetRemainingInteractDurationForAgent` | Sets the remaining seconds for someone holding |
