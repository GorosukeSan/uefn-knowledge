# texture_block.GetTint

> Summary: Gets the tint applied to the image.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the tint applied to the image.
GetTint<native><public>():color
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: the default is white, but the read back is (1.000018, 0.999926, 0.999927), not exactly 1. Do not compare colors with =.

## Specification (declarations)
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:texture_block):color =
    Block.GetTint()
```
