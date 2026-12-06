# game_action_instigator.GetInstigatorAgent

> Summary: Returns the `agent` for `InInstigator`. Fails if `InInstigator` is not an `agent`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Game`

## Declaration
```verse
# Returns the `agent` for `InInstigator`. Fails if `InInstigator` is not an `agent`.
(InInstigator:game_action_instigator).GetInstigatorAgent<native><public>()<transacts><decides>:agent
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetInstigatorAgent(...)` on a value of `game_action_instigator`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetInstigatorAgent[] from the player's instigator` → `agent=ok`
