# text_base.SetText

> Summary: Sets the text displayed in the widget.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetText → SetText → GetText on a text_block not added to the screen` → `notAdded: before=a after=b`
