# interactable_cooldown_per_agent

> Summary: Used to set a cooldown per agent when interacted.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Duration` `@editable` | `var Duration<native><public>:float = external {}` | The duration in seconds after a successful interaction, before the interacting agent can initiate a subsequent interaction. This is only used if the duration is |
| `RemainingDuration` | `var<private> RemainingDuration<native><public>:[agent]float = external {}` | Deprecated. The cooldown remaining, in seconds, before a particular agent is able to initiate an interaction on this component. Use GetRemainingDurationForAgent |
| `ExpiredEvent` | `ExpiredEvent<native><public>:listenable(agent) = external {}` | Event which fires when the per agent cooldown expires. Sends the agent which was previously affected by the cooldown. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetRemainingDurationForAgent](SetRemainingDurationForAgent.md) | Set the remaining per agent cooldown duration in seconds, for the agent supplied.When a cooldown starts on the component |
| [GetRemainingDurationForAgent](GetRemainingDurationForAgent.md) | Get the remaining per agent cooldown duration in seconds, for the agent supplied. Returns zero when that agent has no co |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of interactable_cooldown_per_agent{}` → `default=(duration=0.000000)`

## Specification
- The declaration is `class<concrete>` (digest). Create it with `interactable_cooldown_per_agent{}`; the default is `Duration` = 0.0 (UEFN editor record). Held in `CooldownPerAgent` of `basic_interactable_component`.
- Set 5 seconds, then writing 0 cancels it immediately, and it can be set even for an agent who has not interacted (check record, v43.00, in the editor: `0 → set 5 → 4 after 1 s → set 0 → 0`).
- With a 4 second setting, right after `Start[]` succeeds it is about 3.9 seconds, and 1 second later about 2.9 seconds (UEFN editor record). It decreases over time.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 1 人あたり 3 秒のクールダウンを付ける
MakeCooldown():interactable_cooldown_per_agent =
    interactable_cooldown_per_agent{Duration := 3.0}

# agent がクールダウンから戻ったら知らせる
Watch(Cd:interactable_cooldown_per_agent)<suspends>:agent =
    Cd.ExpiredEvent.Await()
```
