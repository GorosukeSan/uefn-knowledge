# texture_block.SetImage

> Summary: Sets the image to render.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the image to render.
SetImage<native><public>(InImage:texture):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Swap(Block:texture_block, NewImage:texture):void =
    Block.SetImage(NewImage)
```
