# player_input.AddInputMapping

> Summary: Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
# Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
AddInputMapping<native><public>(InputMapping:input_mapping):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddInputMapping of UI.MenuNavigationMapping twice → number of NextTab events in 0.3 seconds with no input (Remove at the end)` → `added twice, 0.3s without input: begin=0 trigger=0 end=0`

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

Open(P:player):void =
    if (I := GetPlayerInput[P]):
        I.AddInputMapping(MenuNavigationMapping)

Close(P:player):void =
    if (I := GetPlayerInput[P]):
        I.RemoveInputMapping(MenuNavigationMapping)
```
