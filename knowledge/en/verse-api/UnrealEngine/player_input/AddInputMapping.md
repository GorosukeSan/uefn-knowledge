# player_input.AddInputMapping

> Summary: player_input.AddInputMapping
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
AddInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddInputMapping(TraversalMapping) → Space twice → RemoveInputMapping → Space twice` → 4 ActivationTriggeredEvent and 2 JumpedEvent → 0 of both after removal

## Example
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Enable(Input:player_input, Mapping:input_mapping):void =
    Input.AddInputMapping(Mapping)
```
