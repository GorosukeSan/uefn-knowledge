# player_input (/UnrealEngine.com/ControlInput)

> Summary: The older entry point for receiving controls. It is deprecated in v44.10, so use [player_input](../../Verse/player_input/README.md) in `/Verse.org/Input`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/ControlInput`

## Porting
`GetPlayerInput[]`, `GetInputEvents()`, `AddInputMapping()` and `RemoveInputMapping()` exist under the same names in the new module. Start by changing `using { /UnrealEngine.com/ControlInput }` to `using { /Verse.org/Input }`.

The event names differ.

| Old name | New name |
| --- | --- |
| `DetectionBeginEvent` | `BeginDetectEvent` |
| `DetectionOngoingEvent` | `DetectionOngoingEvent` (same) |
| `ActivationTriggeredEvent` | `TriggerActivationEvent` |
| `ActivationCanceledEvent` | `CancelActivationEvent` |
| `DetectionEndEvent` | `EndDetectEvent` |

If something should run once per press, switch to `BeginDetectEvent` while you are there ([input_events](../../Verse/input_events/README.md)).

With either type, adding and then removing `TraversalMapping` also disables the built-in jump (v44.00). Delete any `RemoveInputMapping(TraversalMapping)` in old code.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'player_input' from the '/Verse.org/Input' module instead. This is the main manager class for input-related settings and functions for a player.
(/UnrealEngine.com/ControlInput:)player_input<native><public> := class:
```

Functions:

```verse
AddInputMapping<native><public>(InputMapping:input_mapping):void

RemoveInputMapping<native><public>(InputMapping:input_mapping):void

GetInputEvents<native><public>(ActionToBind:input_action(t) where t:type):(/UnrealEngine.com/ControlInput:)input_events(t)
```

## Related
- [player_input (/Verse.org/Input)](../../Verse/player_input/README.md)
