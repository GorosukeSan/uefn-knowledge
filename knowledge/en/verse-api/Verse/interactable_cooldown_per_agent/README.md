# interactable_cooldown_per_agent

> Summary: The per-person cooldown for a [basic_interactable_component](../basic_interactable_component/README.md). Only the one who succeeded has to wait.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It fits a supply box each person may use every 10 seconds, or anything one person should not hog. Others can use it in the meantime. To stop everyone, use [interactable_cooldown](../interactable_cooldown/README.md). You can set both.

## How to use it
Put it in `CooldownPerAgent` on the `basic_interactable_component`. You can read and write the remaining time per person, which allows effects such as "an elimination makes it ready again".

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach next to a basic_interactable_component with CooldownPerAgent set
supply_cooldown_component<public> := class<final_super>(component):
    # Ends this person's cooldown
    Reset<public>(Agent:agent):void =
        if (Cooldown := FindCooldown[]):
            Cooldown.SetRemainingDurationForAgent(Agent, 0.0)

    # Seconds left, or 0 when there is no cooldown
    GetWaitSeconds<public>(Agent:agent)<transacts>:float =
        if (Cooldown := FindCooldown[]):
            Cooldown.GetRemainingDurationForAgent(Agent)
        else:
            0.0

    FindCooldown()<transacts><decides>:interactable_cooldown_per_agent =
        Entity.GetComponent[basic_interactable_component].CooldownPerAgent?
```

Calling `Reset` for someone who has not used it yet is fine.

## Behavior and notes
- With 4 seconds set, about 3.9 seconds remained right after `Start[]` succeeded and about 2.9 one second later (v44.00).
- Setting 2 seconds with `SetRemainingDurationForAgent` makes that person's `CanInteract[]` fail. Setting it back to 0 makes it usable at once (v44.00).
- `SetRemainingDurationForAgent` on an object not assigned to any `component` left the remaining time at 0 (v44.00). Put it in `CooldownPerAgent` first.
- Starting a cooldown while that person is holding cancels the hold.
- Changing `Duration` later does not change the time left for people already waiting.
- The `RemainingDuration` variable is deprecated. Use `GetRemainingDurationForAgent`.

## Declaration
```verse
# Used to set a cooldown per agent when interacted.
interactable_cooldown_per_agent<native><public> := class<concrete>:
    @editable
    # The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction.
    # This is only used if the duration is greater than 0.0. Modifying this does not affect the cooldown remaining for an agent already on cooldown.
    # This property gives other agents time to interact, when there is a limited number of Simultaneous Interactors.
    var Duration<native><public>:float = external {}

    @deprecated {Message := "Use `GetRemainingDurationForAgent` instead."}
    # Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent instead.
    var<private> RemainingDuration<native><public>:[agent]float = external {}

    # Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown.
    ExpiredEvent<native><public>:listenable(agent) = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component for an agent, if there is an in progress interaction for that agent, it is canceled.
    SetRemainingDurationForAgent<final><native><public>(Agent:agent, InRemainingDuration:float)<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no cooldown running.
    GetRemainingDurationForAgent<final><native><public>(Agent:agent)<transacts>:float
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Duration` | `float` | Seconds before the same person can use it again. Only used when above 0 |
| `ExpiredEvent` | `listenable(agent)` | Fires when it ends, with the person who was waiting |

## Functions
| Function | Description |
| --- | --- |
| `GetRemainingDurationForAgent` | Returns that person's remaining seconds, 0 when there is no cooldown |
| `SetRemainingDurationForAgent` | Sets that person's remaining seconds. `0.0` clears it |
