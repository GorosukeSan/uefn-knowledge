# button.UnhighlightEvent

> Summary: button.UnhighlightEvent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
UnhighlightEvent<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to UnhighlightEvent, add with InputMode All and SetFocus → RemoveWidget` → `unhighlightsAfterRemove=0`
