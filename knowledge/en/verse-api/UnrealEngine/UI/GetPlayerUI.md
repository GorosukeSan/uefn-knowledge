# UI.GetPlayerUI

> Summary: Returns the `player_ui` associated with `Player`. Fails if there is no `player_ui` associated with `Player`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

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
- v44.00: `GetPlayerUI[] on a player → add a text_block and remove it` → `ok addWidgetWorks parentAfterAdd=none`

## Specification (declarations)
- The digest says it fails "when that player has no `player_ui`".
- In the editor: `text_block` could be added to the obtained `player_ui` and removed.
- Returns a different `player_ui` for each `player` (digest description: "`player_ui` tied to `Player`"). To show the same widget to everyone, `AddWidget` it repeatedly for all players.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Show(Player:player, Widget:widget):void =
    # Add a widget to the player's screen
    if (PlayerUI := GetPlayerUI[Player]):
        PlayerUI.AddWidget(Widget)
```
