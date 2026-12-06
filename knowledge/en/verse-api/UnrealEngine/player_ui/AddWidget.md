# player_ui.AddWidget

> Summary: Adds `Widget` to this `player_ui` using default `player_ui_slot` configuration options.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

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
