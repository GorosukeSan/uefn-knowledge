# UI (module-level functions and values)
> Summary: The module with Fortnite-styled text, buttons and sliders, and the names that point to the parts of the standard HUD.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## What is in it
- Text is [text_block](../text_block/README.md).
- There are three buttons, `button_loud`, `button_regular` and `button_quiet`. See [text_button_base](../text_button_base/README.md).
- To let a player choose a value, use [slider_regular](../slider_regular/README.md).
- To hide the health bar, the minimap and so on, use [fort_hud_controller](../fort_hud_controller/README.md). The [hud_element_identifier](../hud_element_identifier/README.md) family names the parts to hide.

The containers that arrange widgets, such as `canvas` and `stack_box`, are in [/UnrealEngine.com/Temporary/UI](../../UnrealEngine/UI/README.md).

## The three deprecated functions
`HideHUDElements`, `ShowHUDElements` and `ResetHUDElementVisibility` at the top of the module are deprecated. You call them on a `player_ui`, so they look like they affect one player, but **they change the HUD of everyone**.

When you find them in older code, rewrite them with the functions of `fort_playspace.GetHUDController()`. If only one player was meant, choose the names that contain `ForPlayer`.

| Old call | For everyone | For one player |
| --- | --- | --- |
| `PlayerUI.HideHUDElements(Elements)` | `HideElements(Elements)` | `HideElementsForPlayer(Player, Elements)` |
| `PlayerUI.ShowHUDElements(Elements)` | `ShowElements(Elements)` | `ShowElementsForPlayer(Player, Elements)` |
| `PlayerUI.ResetHUDElementVisibility(Elements)` | `ResetElementVisibility(Elements)` | `ResetElementsForPlayer(Player, Elements)` |

## Declaration
```verse
@deprecated {Message := "Use `fort_playspace.GetHUDController().HideElements()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().HideElements()`.
# Hides a set of HUD elements.
(PlayerUI:player_ui).HideHUDElements<native><public>(HUDElements:[]hud_element_identifier):void

@deprecated {Message := "Use `fort_playspace.GetHUDController().ResetElementVisibility()` instead."}
# Deprecated. This function affects all players. Please use `fort_playspace.GetHUDController().ResetElementVisibility()`.
# Resets the visibility for a set of HUD elements.
(PlayerUI:player_ui).ResetHUDElementVisibility<native><public>(HUDElements:[]hud_element_identifier):void
```

## Related
- [Controlling the standard Fortnite HUD](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)
