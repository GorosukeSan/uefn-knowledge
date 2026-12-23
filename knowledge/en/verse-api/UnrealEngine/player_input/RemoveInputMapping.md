# player_input.RemoveInputMapping

> Summary: player_input.RemoveInputMapping
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `AddInputMapping(TraversalMapping) → Space twice → RemoveInputMapping → Space twice` → after removal, 0 ActivationTriggeredEvent and 0 JumpedEvent

## Example
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Disable(Input:player_input, Mapping:input_mapping):void =
    Input.RemoveInputMapping(Mapping)
```
