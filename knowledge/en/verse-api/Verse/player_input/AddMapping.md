# player_input.AddMapping

> Summary: Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Enables InputMapping and the input_actions within it for evaluation. Each call is one hold on the mapping; it stays enabled until every hold is released. Canceling the returned cancelable releases this call's hold only. RemoveInputMapping does not release these holds.
AddMapping<public>(InputMapping:input_mapping)<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Press Space twice: before adding TraversalMapping / after adding / a higher-priority subscriber consumes it / all cancelled` → events arrived only after adding. After Cancel, pressing Space gave 0 JumpedEvent, and the built-in jump also stopped working (it came back later with the UE version of AddInputMapping. Cause not verified)

## Specification
- `@experimental`. Not usable on a published island.

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Enable(Input:player_input, Mapping:input_mapping)<transacts>:cancelable =
    # 返る cancelable で、この呼び出しの分だけ外せる
    Input.AddMapping(Mapping)
```
