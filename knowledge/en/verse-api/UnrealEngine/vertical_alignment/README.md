# vertical_alignment

> Summary: `widget` vertical alignment mode.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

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

## Specification (declarations)
- When `Orientation` of `stack_box` is `Vertical`, the main axis is vertical. `Distribution` is how the main-axis space is divided, and `VerticalAlignment` is the position within the area received by `Distribution` (read from the digest's "alignment comes after the area is made"; not verified in the editor).
