# healing_result

> Summary: Results for healing events on Fortnite objects.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Results for healing events on Fortnite objects.
healing_result<native><public> := struct<epic_internal>:
    # Object that was healed.
    Target<native><public>:healable

    # Amount of healing applied to `Target`.
    Amount<native><public>:float

    # Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc.
    Source<native><public>:?game_action_causer = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Target` | `Target<native><public>:healable` | Object that was healed. |
| `Amount` | `Amount<native><public>:float` | Amount of healing applied to `Target`. |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agent, etc. that instigated healing of the `Target`. Can be false when damage is instigated by code, the environment, etc. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that healed `Target`. Can be false when damage is caused by code, the environment, etc. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
