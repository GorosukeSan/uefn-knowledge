# UI.GetPlayerUI

> Summary: Returns the `player_ui` associated with `Player`. Fails if there is no `player_ui` associated with `Player`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the `player_ui` associated with `Player`.
# Fails if there is no `player_ui` associated with `Player`.
GetPlayerUI<native><public>(Player:player)<transacts><decides>:player_ui
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetPlayerUI[] on a player → add a text_block and remove it` → `ok addWidgetWorks parentAfterAdd=none`
