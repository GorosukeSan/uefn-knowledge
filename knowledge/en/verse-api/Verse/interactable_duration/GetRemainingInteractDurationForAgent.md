# interactable_duration.GetRemainingInteractDurationForAgent

> Summary: Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Returns an agent’s remaining duration, in seconds, for interaction. Fails if the agent is not interacting with this component.Returns the same value when called multiple times within a transaction.
GetRemainingInteractDurationForAgent<final><native><public>(Agent:agent)<decides><reads>:float
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before Start and 0.5 seconds after Start with a 3-second hold` → `before=fail afterStart=fail`
- Partially verified (v44.00, in the editor): `Before Start and 0.5 seconds after Start with a 3-second hold` → `before=fail after0.5s=fail`
