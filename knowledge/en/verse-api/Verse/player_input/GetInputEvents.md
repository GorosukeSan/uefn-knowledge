# player_input.GetInputEvents

> Summary: Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on clients.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
# Returns the input_events for this action. Subscribe during server setup; a handler marked <predicts> can also run on clients.
GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):input_events(t)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Get GetInputEvents of the same action twice without adding a mapping, subscribe to each and wait 0.2 seconds` → `subscribed twice without mapping: first(begin=0 trigger=0 end=0) second(begin=0 trigger=0 end=0)`
