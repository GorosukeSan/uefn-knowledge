# text_base.SetTextColor

> Summary: Sets the color of the displayed text.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the color of the displayed text.
SetTextColor<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Yellow without adding to the screen, set Cyan on screen and read it` → `offScreen(Yellow)=(R=0.822626,G=0.903140,B=0.129047) onScreen(Cyan)=(R=0.560379,G=0.910227,B=0.982417)`
