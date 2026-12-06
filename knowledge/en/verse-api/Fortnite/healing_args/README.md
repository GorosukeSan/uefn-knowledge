# healing_args

> Summary: Parameters for common healing functions on Fortnite objects.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Parameters for common healing functions on Fortnite objects.
healing_args<native><public> := struct:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Instigator` | `Instigator<native><public>:?game_action_instigator = external {}` | Player, agents, etc. that instigated the healing of the object. |
| `Source` | `Source<native><public>:?game_action_causer = external {}` | Player, weapon, vehicle, etc. that healed the object. |
| `Amount` | `Amount<native><public>:float` | Amount of healing to apply to the object. |
