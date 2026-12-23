# ControlInput.GetPlayerInput

> Summary: Deprecated: use 'GetPlayerInput' from the '/Verse.org/Input' module instead. Access input-related data and settings for a player.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/ControlInput`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3630}
@deprecated
# Deprecated: use 'GetPlayerInput' from the '/Verse.org/Input' module instead. Access input-related data and settings for a player.
(/UnrealEngine.com/ControlInput:)GetPlayerInput<native><public>(Player:player)<transacts><decides>:(/UnrealEngine.com/ControlInput:)player_input
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 3630}` (usable in projects uploaded with v36.30 or later)
- `@deprecated`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayerInput[] on a player` → `ok`

## Notes
- Deprecated. Use `GetPlayerInput` in the `/Verse.org/Input` module instead.

## Example
```verse
using { /UnrealEngine.com/ControlInput }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Bind(Player:player, Mapping:input_mapping):void =
    if (Input := GetPlayerInput[Player]):
        Input.AddInputMapping(Mapping)
```
