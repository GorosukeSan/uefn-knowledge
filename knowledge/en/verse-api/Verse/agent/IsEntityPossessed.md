# agent.IsEntityPossessed

> Summary: Checks if an entity is possessed.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Simulation`

## Declaration
```verse
# Checks if an entity is possessed.
(InAgent:agent).IsEntityPossessed<public>(PossessableComponent:possessable_component)<decides><reads>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Extension function: call `X.IsEntityPossessed(...)` on a value of `agent`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEntityPossessed with the player's GetPossessedEntities()[0]` → `ownFirst=ok count=1`
