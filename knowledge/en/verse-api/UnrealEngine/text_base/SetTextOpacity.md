# text_base.SetTextOpacity

> Summary: Sets the opacity of the displayed text.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the opacity of the displayed text.
SetTextOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set 0 without adding to the screen, set 0.75 on screen, and read it back` → `offScreen(0)=0.000000 onScreen(0.75)=0.750000`
