# damage_args

> Summary: Parameters for common damage functions on Fortnite objects.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Parameters for common damage functions on Fortnite objects.
damage_args<native><public> := struct:
    # Player, agent, etc. that instigated the damage to the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that damaged the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of damage to apply to the object.
    Amount<native><public>:float
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agent, etc. that instigated the damage to the object. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that damaged the object. |
| `Amount` | `Amount<native><public>:float` | Amount of damage to apply to the object. |
