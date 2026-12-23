# carryable_spawner_agent_impact_result

> Summary: Payload of `device_event_carryable_spawner_agent_impact`.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Target` | `Target<native><public>:?agent` | Agent impacted by the carryable. |
| `Source` | `Source<native><public>:?agent` | The agent responsible for the impact. Either the thrower, or if none exists, the agent who instigated the carryable to spawn. |
| `Damage` | `Damage<native><public>:float` | Damage applied by the impact. |
| `ImpactedFromThrow` | `ImpactedFromThrow<native><public>:logic` | Whether the impact was a direct result of being thrown (as opposed to an indirect hit from bouncing or rolling). |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
