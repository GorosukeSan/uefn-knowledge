# player_input.RemoveInputMapping

> Summary: Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input`

## Declaration
```verse
# Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Remove a mapping that was not added → Add → Remove twice (does it error?)` → `removeWithoutAdd=done addThenRemoveTwice=done`

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Disable(Input:player_input, Mapping:input_mapping):void =
    Input.RemoveInputMapping(Mapping)
```
