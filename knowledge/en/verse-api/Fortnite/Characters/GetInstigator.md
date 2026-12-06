# Characters.GetInstigator

> Summary: Returns a `game_action_instigator` interface for `InAgent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns a `game_action_instigator` interface for `InAgent`.
(InAgent:agent).GetInstigator<native><public>()<transacts>:game_action_instigator
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetInstigator(...)` on a value of `agent`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetInstigator → whether GetInstigatorAgent is the same player` → `back=same`
