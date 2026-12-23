# player_input.GetInputEvents

> Summary: player_input.GetInputEvents
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):(/UnrealEngine.com/ControlInput:)input_events(t)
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

Watch(Input:player_input, Action:input_action(logic)):cancelable =
    Events := Input.GetInputEvents(Action)
    Events.ActivationTriggeredEvent.Subscribe(OnTriggered)

OnTriggered(Info:tuple(player, logic)):void =
    Print("input triggered")
```
