# margin

> Summary: Four lengths in one value: left, top, right and bottom. In some places it is padding, in others a position and a size.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Meaning by place
| Where | `Left` and `Top` | `Right` and `Bottom` |
| --- | --- | --- |
| `Padding` of [stack_box_slot](../stack_box_slot/README.md) and [overlay_slot](../overlay_slot/README.md) | Padding on the left and top | Padding on the right and bottom |
| `Offsets` of [canvas_slot](../canvas_slot/README.md) with a single reference point | Distance from the point | Width and height |
| `Offsets` of [canvas_slot](../canvas_slot/README.md) when stretched | Gap on the left and top | Gap on the right and bottom |

One unit is one pixel on a 1920x1080 screen, and sides you leave out are 0.

## How to use it
Equal padding on all sides, or matching horizontal and vertical padding, comes up again and again. Small functions keep the code readable.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }

# Same on all four sides
UniformMargin<public>(Size:float)<computes>:margin =
    margin{Left := Size, Top := Size, Right := Size, Bottom := Size}

# Same left and right, same top and bottom
SymmetricMargin<public>(Horizontal:float, Vertical:float)<computes>:margin =
    margin{Left := Horizontal, Top := Vertical, Right := Horizontal, Bottom := Vertical}
```

Use them as in `Padding := UniformMargin(16.0)`.

## Declaration
```verse
# Specifies the gap outside each edge separating a `widget` from its neighbors.
# Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
margin<native><public> := struct<concrete><computes>:
    # The left edge spacing.
    Left<native><public>:float = external {}

    # The top edge spacing.
    Top<native><public>:float = external {}

    # The right edge spacing.
    Right<native><public>:float = external {}

    # The bottom edge spacing.
    Bottom<native><public>:float = external {}
```

## Related
- [canvas_slot (how placement works)](../canvas_slot/README.md)
