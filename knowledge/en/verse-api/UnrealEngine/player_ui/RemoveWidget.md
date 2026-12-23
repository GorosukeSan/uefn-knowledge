# player_ui.RemoveWidget

> Summary: Removes `Widget` from this `player_ui`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes `Widget` from this `player_ui`.
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `AddWidget → RemoveWidget, the second RemoveWidget, RemoveWidget of a widget that was not added` → `added: parent=none root=same | removed: parent=none | removeTwice/neverAdded=no error`
- v44.00: screen: the whole canvas disappeared

## Specification (declarations)
- A removed widget is not destroyed and remains as a value of `widget`. After removal, `GetRootWidget` / `GetParentWidget` fail again (in the editor: none after RemoveWidget).
- The round trip of removing a widget added with `AddWidget` passed without errors (in the editor: add, read, remove).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Hide(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.RemoveWidget(Widget)
```
