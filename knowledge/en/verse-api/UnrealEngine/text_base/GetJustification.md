# text_base.GetJustification

> Summary: Gets the text justification in the widget.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the text justification in the widget.
GetJustification<native><public>():text_justification
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetJustification with the default / DefaultJustification := Right` → `default=Left defaultRight=Right`
