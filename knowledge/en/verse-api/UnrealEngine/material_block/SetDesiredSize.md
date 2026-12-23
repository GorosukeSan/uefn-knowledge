# material_block.SetDesiredSize

> Summary: Sets the size this widget desired to be displayed in.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → SetImage(material with another value) → value of GetImage → SetTint(red), SetDesiredSize(300, 200) → read back → (-10, 0)` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) img=0.500000 | SetImage img=0.250000 DefaultImage=0.250000 | set size=(300.000000,200.000000) tint=(0.439638,0.089699,0.017510) | neg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510)`

## Specification (declarations)
- The same declaration as `color_block.SetDesiredSize`. In `color_block`, negative values, 0, -Inf and NaN were also stored without clamping (in the editor). Not verified for this type.
- The meaning of desired size is common to the 3 kinds (`color_block` / `texture_block` / `material_block`). There are editor records only for `color_block`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:material_block):void =
    Block.SetDesiredSize(vector2{X := 64.0, Y := 64.0})
```
