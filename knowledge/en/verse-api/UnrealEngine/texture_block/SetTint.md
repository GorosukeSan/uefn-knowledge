# texture_block.SetTint

> Summary: Sets the tint applied to the image.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the tint applied to the image.
SetTint<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: putting in NamedColors.Red read (0.439638, 0.089699, 0.017510). It is not a pure (1, 0, 0).
- v44.00: screen: a red Tint on a 4-color image → only the red component remains (multiplication)

## Specification (declarations)
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Tint(Block:texture_block):void =
    Block.SetTint(NamedColors.Orange)
```
