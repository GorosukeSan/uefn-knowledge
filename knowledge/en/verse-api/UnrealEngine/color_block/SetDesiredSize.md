# color_block.SetDesiredSize

> Summary: Sets the size this widget desired to be displayed in.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetDesiredSize(-5,0) without adding to the screen, SetDesiredSize(64,32) on screen` → `offScreen(-5,0)=(X=-5.000000,Y=0.000000) onScreen(64,32)=(X=64.000000,Y=32.000000)`
- Partially verified (v44.00, in the editor): `A different construction and state: GetDesiredSize after initializing DefaultDesiredSize with a negative value. SetDesiredSize with a negative value after adding to the screen` → `archetype DefaultDesiredSize(-3,-4)=(X=-3.000000,Y=-4.000000) | on screen SetDesiredSize(-5,-7)=(X=-5.000000,Y=-7.000000)`
- Partially verified (v44.00, in the editor): `Other inputs (not added to the screen): SetDesiredSize with 0, a very large value and a negative value, -Inf and NaN, then read back (how far do they pass through unrounded?)` → `zero=(X=0.000000,Y=0.000000) | (-1e6, 1e9)=(X=-1000000.000000,Y=1000000000.000000) | (-Inf, NaN)=(X=-Inf,Y=NaN)`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: 200×100 → 400×50 in a SizeToContent slot

## Specification (declarations)
- In the editor: it can be set and read back even without being added to the screen. On screen too, (64, 32) was read back.
- In the editor: there is no range check. Negative (-5, 0), 0, 1e9, -Inf and NaN are stored as is.

## Notes
- Negative values (-5, 0) are set as they are.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:color_block):void =
    Block.SetDesiredSize(vector2{X := 200.0, Y := 40.0})
```
