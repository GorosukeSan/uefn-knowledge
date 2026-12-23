# player_ui.RemoveWidget

> Summary: Removes `Widget` from this `player_ui`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes `Widget` from this `player_ui`.
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget → RemoveWidget, the second RemoveWidget, RemoveWidget of a widget that was not added` → `added: parent=none root=same | removed: parent=none | removeTwice/neverAdded=no error`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the whole canvas disappeared

## Specification (declarations)
- A removed widget is not destroyed and remains as a value of `widget`. After removal, `GetRootWidget` / `GetParentWidget` fail again (in the editor: none after RemoveWidget).
- The round trip of removing a widget added with `AddWidget` passed without errors (in the editor: add, read, remove). The behavior of removing a widget that was not added is not verified.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Hide(PlayerUI:player_ui, Widget:widget):void =
    PlayerUI.RemoveWidget(Widget)
```
