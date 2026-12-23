# text_base.SetTextSize

> Summary: Sets the size of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the size of the displayed text.
SetTextSize<native><public>(InSize:float):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set -5 / 0 without adding to the screen, set 48 on screen and read it` → `offScreen(-5)=-5.000000 offScreen(0)=0.000000 onScreen(48)=48.000000`
- Partially verified (v44.00, in the editor): `Another way to build and another state: initialize DefaultTextSize with -5 and read it. After adding to the screen, SetTextSize with -5 and 100000` → `archetype DefaultTextSize -5=-5.000000 | on screen -5=-5.000000 | on screen 100000=100000.015625`
- Partially verified (v44.00, in the editor): `Other inputs (not added to the screen): SetTextSize with -1000000, Inf and NaN and read it` → `-1e6=-1000000.000000 | Inf=Inf | NaN=NaN`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: it got bigger

## Specification (declarations)
- Editor record: negative, 0, -1e6, Inf and NaN are also stored without clamping. 100000 becomes 100000.015625 (float precision).
- The default size is 32.0 (in the editor).

## Notes
- Negative values (-5) and 0 are set as they are.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Enlarge(Text:text_base):void =
    Text.SetTextSize(32.0)
```
