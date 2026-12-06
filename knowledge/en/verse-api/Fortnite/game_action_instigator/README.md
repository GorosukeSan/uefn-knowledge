# game_action_instigator

> Summary: Implemented by Fortnite objects that initiate game actions, such as damage and heal. For example, player or agents. Event listeners often use `game_action_instigators` to calculate player damage scores.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Implemented by Fortnite objects that initiate game actions, such as damage and heal. For example, player or agents.
# Event listeners often use `game_action_instigators` to calculate player damage scores.
game_action_instigator<native><public> := interface<epic_internal>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetInstigatorAgent](GetInstigatorAgent.md) (extension) | Returns the `agent` for `InInstigator`. Fails if `InInstigator` is not an `agent`. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
