# color_block.SetColor

> Summary: Sets the widget's color.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the widget's color.
SetColor<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetColor(Blue) without adding to the screen, SetColor(sRGB 255,128,0) on screen` → `offScreen(Blue)=(R=0.177392,G=0.096786,B=0.870880) onScreen(255,128,0)=(R=0.522310,G=0.265289,B=0.041586)`
