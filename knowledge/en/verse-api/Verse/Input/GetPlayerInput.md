# Input.GetPlayerInput

> Summary: Access input-related data and settings for a player.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Input`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Access input-related data and settings for a player.
GetPlayerInput<native><public>(Player:player)<transacts><decides>:player_input
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayerInput[] on a player` → `ok`

## Example
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# プレイヤーのメニュー用入力を有効にする
EnableMenuInput(P:player):void =
    if (I := GetPlayerInput[P]):
        I.AddInputMapping(MenuNavigationMapping)
```
