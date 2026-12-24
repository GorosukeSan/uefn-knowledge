# vertical_alignment

> Summary: Chooses whether a widget sits at the top, center or bottom of the space it was given, or stretches to its height.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

| Value | Placement | Typical use |
| --- | --- | --- |
| `Center` | Center. Used by slots when omitted | A row with an icon and text |
| `Top` | Top edge | Cards of different heights side by side |
| `Bottom` | Bottom edge | A unit next to a large number |
| `Fill` | Stretched to the full height | Backgrounds, vertical dividers |

It is used in the same places as [horizontal_alignment](../horizontal_alignment/README.md).

A vertical `stack_box` packs its items from the top, so no item has spare height and `Bottom` does nothing. Give the slot more room first with `Distribution := option{1.0}` ([stack_box_slot](../stack_box_slot/README.md)).

## Declaration
```verse
# `widget` vertical alignment mode.
vertical_alignment<native><public> := enum:
    # Center `widget` vertically within the slot.
    Center
    # Align `widget` to the top of the slot.
    Top
    # Align `widget` to the bottom of the slot.
    Bottom
    # `widget` fills the slot vertically.
    Fill
```

## Related
- [horizontal_alignment](../horizontal_alignment/README.md)
