# texture_block.SetDesiredSize

> Summary: Sets the size this widget desired to be displayed in.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: both (400, 400) and (-10, 0) go in as is and are not clamped (read back).
- v44.00: screen: 150×150 → 300×100

## Specification (declarations)
- The same declaration as `color_block.SetDesiredSize`. In `color_block`, negative values, 0, -Inf and NaN were also stored without clamping (in the editor).
- The meaning of desired size is common to the 3 kinds (`color_block` / `texture_block` / `material_block`). There are editor records only for `color_block`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:texture_block):void =
    Block.SetDesiredSize(vector2{X := 64.0, Y := 64.0})
```
