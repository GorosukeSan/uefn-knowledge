# texture_block.GetTiling

> Summary: Gets the tiling option.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the tiling option.
GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: the default is Stretch both horizontally and vertically. The value of SetTiling is returned as a (horizontal, vertical) pair.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

IsRepeating(Block:texture_block):logic =
    Horizontal := Block.GetTiling()(0)
    if (Horizontal = image_tiling.Repeat):
        true
    else:
        false
```
