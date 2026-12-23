# player_input.RemoveInputMapping

> Summary: player_input.RemoveInputMapping
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddInputMapping(TraversalMapping) → Space twice → RemoveInputMapping → Space twice` → after removal, 0 ActivationTriggeredEvent and 0 JumpedEvent (the built-in jump also stopped working. Cause not verified)

## Example
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Disable(Input:player_input, Mapping:input_mapping):void =
    Input.RemoveInputMapping(Mapping)
```
