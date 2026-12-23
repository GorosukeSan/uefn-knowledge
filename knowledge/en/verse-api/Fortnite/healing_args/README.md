# healing_args

> Summary: Parameters for common healing functions on Fortnite objects.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Parameters for common healing functions on Fortnite objects.
healing_args<native><public> := struct:
    # Player, agents, etc. that instigated the healing of the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of healing to apply to the object.
    Amount<native><public>:float
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agents, etc. that instigated the healing of the object. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that healed the object. |
| `Amount` | `Amount<native><public>:float` | Amount of healing to apply to the object. |
