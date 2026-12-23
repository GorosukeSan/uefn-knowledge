# text_base.GetTextColor

> Summary: Gets the color of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the color of the displayed text.
GetTextColor<native><public>():color
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTextColor with the default / DefaultTextColor := Green` → `default=(R=0.000000,G=0.000000,B=0.000000) defaultGreen=(R=0.082672,G=0.175590,B=0.024076)`

## Specification (declarations)
- In the editor: the default is black (0.0, 0.0, 0.0). Created with `DefaultTextColor := Green`, it is (0.0827, 0.1756, 0.0241).
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentColor(Text:text_base):color =
    Text.GetTextColor()
```
