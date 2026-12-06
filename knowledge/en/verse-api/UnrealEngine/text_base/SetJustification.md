# text_base.SetJustification

> Summary: Sets the text justification in the widget.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the text justification in the widget.
SetJustification<native><public>(InJustification:text_justification):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Center without adding to the screen, set InvariantRight on screen, and read it back` → `offScreen(Center)=Center onScreen(InvariantRight)=Right`
