# texture_block.SetTiling

> Summary: Sets the tiling option when the image is smaller than the allocated size.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the tiling option when the image is smaller than the allocated size.
SetTiling<native><public>(InHorizontalTiling:image_tiling, InVerticalTiling:image_tiling):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: putting in (Repeat, Stretch) read back as is.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Tile(Block:texture_block):void =
    Block.SetTiling(image_tiling.Repeat, image_tiling.Stretch)
```
