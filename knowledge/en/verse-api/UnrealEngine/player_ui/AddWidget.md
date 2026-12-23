# player_ui.AddWidget

> Summary: Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
AddWidget<native><public>(Widget:widget):void

# Adds `Widget` to this `player_ui` using `Slot` for configuration options.
AddWidget<native><public>(Widget:widget, Slot:player_ui_slot):void
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget a text_block → GetText / GetVisibility / IsEnabled / GetParentWidget / GetRootWidget → RemoveWidget` → `text=probe vis=Visible enabled=true parent=none root=has`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the canvas appeared

## Specification (declarations)
- For `widget` after adding it, `GetParentWidget` fails (because it is the root) and `GetRootWidget` returns itself (in the editor).
- The behavior of doing `AddWidget` twice on the same widget is not verified in the editor.
- After `AddWidget`, the widget's visibility stays `Visible` and its enabled state stays `true` (in the editor: vis=Visible enabled=true).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Show(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.AddWidget(Widget)
```
