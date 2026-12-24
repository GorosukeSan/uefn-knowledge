# image_tiling

> Summary: Whether an image stretches to fill its box or repeats as a pattern.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
Give [texture_block](../texture_block/README.md) one for each direction. This repeats a narrow pattern across to make a divider.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }

MakeDivider(Pattern:texture):texture_block =
    texture_block:
        DefaultImage := Pattern
        DefaultDesiredSize := vector2{X := 800.0, Y := 16.0}
        DefaultHorizontalTiling := image_tiling.Repeat
```

Use `DefaultHorizontalTiling` and `DefaultVerticalTiling` when you create the block, and `SetTiling(horizontal, vertical)` to change it later.

Without a setting, the image uses `Stretch` and grows to the size of its area. If `Repeat` changes nothing, check that the image is smaller than the area; the repetition only shows then.

## Declaration
```verse
# Tiling options values
image_tiling<native><public> := enum:
    # Stretch the image to fit the available space.
    Stretch
    # Repeat/Wrap the image to fill the available space.
    Repeat
```

## Values
| Value | Meaning |
| --- | --- |
| `Stretch` | Stretch to fill the box |
| `Repeat` | Repeat until the box is full |

## Related
- [texture_block](../texture_block/README.md)
