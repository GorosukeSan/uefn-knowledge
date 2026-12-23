# color_block.SetColor

> Summary: Sets the widget's color.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the widget's color.
SetColor<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetColor(Blue) without adding to the screen, SetColor(sRGB 255,128,0) on screen` → `offScreen(Blue)=(R=0.177392,G=0.096786,B=0.870880) onScreen(255,128,0)=(R=0.522310,G=0.265289,B=0.041586)`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: red → cyan

## Specification (declarations)
- In the editor: `SetColor` worked even on a `color_block` not added to the screen, and could be read back with `GetColor` (`NamedColors.Blue` → (0.1774, 0.0968, 0.8709)).
- In the editor: it could be read back the same way on screen too (sRGB (255, 128, 0) → (0.5223, 0.2653, 0.0416)).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Paint(Block:color_block):void =
    Block.SetColor(NamedColors.Red)
```
