# text_base.SetTextColor

> Summary: Sets the color of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the color of the displayed text.
SetTextColor<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Yellow without adding to the screen, set Cyan on screen and read it` → `offScreen(Yellow)=(R=0.822626,G=0.903140,B=0.129047) onScreen(Cyan)=(R=0.560379,G=0.910227,B=0.982417)`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: white → yellow

## Specification (declarations)
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).
- In the editor: setting `Yellow` read back (0.8226, 0.9031, 0.1290), and setting `Cyan` read back (0.5604, 0.9102, 0.9824) (works even without being added to the screen).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Warn(Text:text_base):void =
    Text.SetTextColor(NamedColors.Red)
```
