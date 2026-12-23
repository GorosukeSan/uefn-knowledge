# color_block.GetColor

> Summary: Gets the widget's color.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the widget's color.
GetColor<native><public>():color
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetColor with the default / DefaultColor := Red` → `default=(R=1.000018,G=0.999926,B=0.999927) defaultRed=(R=0.439638,G=0.089699,B=0.017510)`

## Specification (declarations)
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).
- In the editor: the default color with nothing specified is (R=1.000018, G=0.999926, B=0.999927). It is the ACES value of white, not exactly (1, 1, 1). Allow for error when comparing.
- In the editor: created with `DefaultColor := NamedColors.Red`, the read back is (0.4396, 0.0897, 0.0175). It is the ACES value of `NamedColors.Red`, not (1, 0, 0).
- The read back of a value set with `SetColor` is the same ACES value (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:color_block):color =
    Block.GetColor()
```
