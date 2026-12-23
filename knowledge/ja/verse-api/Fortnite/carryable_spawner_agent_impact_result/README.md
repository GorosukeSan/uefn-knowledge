# carryable_spawner_agent_impact_result

> 要約: `device_event_carryable_spawner_agent_impact` のペイロードを表す構造体。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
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

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Target` | `Target<native><public>:?agent` | Agent impacted by the carryable. |
| `Source` | `Source<native><public>:?agent` | The agent responsible for the impact. Either the thrower, or if none exists, the agent who instigated the carryable to spawn. |
| `Damage` | `Damage<native><public>:float` | Damage applied by the impact. |
| `ImpactedFromThrow` | `ImpactedFromThrow<native><public>:logic` | Whether the impact was a direct result of being thrown (as opposed to an indirect hit from bouncing or rolling). |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
