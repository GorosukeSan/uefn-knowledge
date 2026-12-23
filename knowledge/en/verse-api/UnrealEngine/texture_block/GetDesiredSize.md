# texture_block.GetDesiredSize

> Summary: Gets the size this widget desired to be displayed in.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the size this widget desired to be displayed in.
GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: the default is (32, 32). The value of SetDesiredSize is returned as is.

## Specification (declarations)
- The default of `color_block` is (32.0, 32.0) (in the editor).
- The meaning of desired size is common to the 3 kinds (`color_block` / `texture_block` / `material_block`). There are editor records only for `color_block`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:texture_block):vector2 =
    Block.GetDesiredSize()
```
