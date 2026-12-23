# text_base.SetTextOpacity

> Summary: Sets the opacity of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the opacity of the displayed text.
SetTextOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set 0 without adding to the screen, set 0.75 on screen, and read it back` → `offScreen(0)=0.000000 onScreen(0.75)=0.750000`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: faded at 0.25

## Specification (declarations)
- In the editor: set `0` without adding to the screen and `0.75` on screen, and read them back.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Dim(Text:text_base):void =
    Text.SetTextOpacity(0.6)
```
