# player_input.AddInputMapping

> Summary: Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
# Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
AddInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddInputMapping of UI.MenuNavigationMapping twice → number of NextTab events in 0.3 seconds with no input (Remove at the end)` → `added twice, 0.3s without input: begin=0 trigger=0 end=0`
