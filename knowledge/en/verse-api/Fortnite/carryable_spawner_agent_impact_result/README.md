# carryable_spawner_agent_impact_result

> Summary: Who was hit by a carryable object, who threw it, and the damage.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
It arrives on `AgentCollideEvent` of [carryable_spawner_device](../carryable_spawner_device/README.md). It arrives even when the damage is set to 0, so you can build dodgeball-style rules where a hit scores a point.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Scores when a throw hits another player directly
dodgeball_score_device := class(creative_device):
    @editable
    Ball:carryable_spawner_device = carryable_spawner_device{}

    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        Ball.AgentCollideEvent.Subscribe(OnHit)

    OnHit(Result:carryable_spawner_agent_impact_result):void =
        if:
            Result.ImpactedFromThrow?
            Thrower := Result.Source?
            Target := Result.Target?
            Thrower <> Target
        then:
            ScoreManager.Activate(Thrower)
```

Check `ImpactedFromThrow` to ignore contacts from rolling or bouncing. If nobody threw it, `Source` is the agent who caused it to spawn.

## Declaration
```verse
# Payload of `device_event_carryable_spawner_agent_impact`.
carryable_spawner_agent_impact_result<native><public> := struct<epic_internal>:
    # Agent impacted by the carryable.
    Target<native><public>:?agent

    # The agent responsible for the impact. Either the thrower, or if none exists, the agent who instigated the carryable to spawn.
    Source<native><public>:?agent

    # Damage applied by the impact.
    Damage<native><public>:float

    # Whether the impact was a direct result of being thrown (as opposed to an indirect hit from bouncing or rolling).
    ImpactedFromThrow<native><public>:logic
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Target` | `?agent` | Who was hit. |
| `Source` | `?agent` | Who threw it, or who spawned it if nobody did. |
| `Damage` | `float` | Damage dealt. |
| `ImpactedFromThrow` | `logic` | `true` for a direct hit from a throw, `false` after a bounce or roll. |
