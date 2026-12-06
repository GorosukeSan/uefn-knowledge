# player_ui.RemoveWidget

> Summary: Removes `Widget` from this `player_ui`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes `Widget` from this `player_ui`.
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget → RemoveWidget, the second RemoveWidget, RemoveWidget of a widget that was not added` → `added: parent=none root=same | removed: parent=none | removeTwice/neverAdded=no error`
