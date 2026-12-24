# horizontal_alignment

> Summary: Chooses whether a widget sits at the left, center or right of the space it was given, or stretches across it.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

| Value | Placement | Typical use |
| --- | --- | --- |
| `Center` | Center. Used by slots when omitted | Headings, button text |
| `Left` | Left edge | Names in a list |
| `Right` | Right edge | Numbers |
| `Fill` | Stretched to the full width | Backgrounds, rows of a list |

Pass it to `HorizontalAlignment` of [stack_box_slot](../stack_box_slot/README.md), [overlay_slot](../overlay_slot/README.md) and [button_slot](../button_slot/README.md). [canvas_slot](../canvas_slot/README.md) does not use it and takes numbers in `Alignment` instead.

If `Left` changes nothing, the slot is exactly as wide as the widget and there is no room to move. Set the parent to `Fill`, or widen the slot with `Distribution`.

For the alignment of lines within a paragraph, use `DefaultJustification` of `text_block` instead.

## Declaration
```verse
# `widget` horizontal alignment mode.
horizontal_alignment<native><public> := enum:
    # Center `widget` horizontally within the slot.
    Center
    # Align `widget` to the left of the slot.
    Left
    # Align `widget` to the right of the slot.
    Right
    # `widget` fills the slot horizontally.
    Fill
```

## Related
- [vertical_alignment](../vertical_alignment/README.md)
