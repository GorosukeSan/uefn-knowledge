# button.HighlightEvent

> Summary: button.HighlightEvent
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
HighlightEvent<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to HighlightEvent, add with InputMode All and SetFocus, wait 0.2 seconds` → `highlightsAfterSetFocus=0`
