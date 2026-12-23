# material_block.SetImage

> Summary: Sets the image to render.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the image to render.
SetImage<native><public>(InImage:material):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; both GetImage and the DefaultImage field changed to the same value): `Default → SetImage(material with another value) → value of GetImage → SetTint(red), SetDesiredSize(300, 200) → read back → (-10, 0)` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) img=0.500000 | SetImage img=0.250000 DefaultImage=0.250000 | set size=(300.000000,200.000000) tint=(0.439638,0.089699,0.017510) | neg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510)`

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Swap(Block:material_block, NewImage:material):void =
    Block.SetImage(NewImage)
```
