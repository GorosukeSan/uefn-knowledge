# overlay_slot

> Summary: Settings for one layer of an [overlay](../overlay/README.md): the padding and alignment used when text sits on a background.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
This example makes a label whose background grows with the text.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

BadgeText<localizes>:message = "New record"

# A label with a background
MakeBadge<public>(Text:message):overlay =
    overlay:
        Slots := array:
            overlay_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                VerticalAlignment := vertical_alignment.Fill
                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
            overlay_slot:
                Padding := margin{Left := 24.0, Top := 12.0, Right := 24.0, Bottom := 12.0}
                Widget := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}

# Places it at the top center of the screen
MakeBadgeScreen<public>():canvas =
    BadgeSlot := canvas_slot:
        Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
        Alignment := vector2{X := 0.5, Y := 0.0}
        Offsets := margin{Top := 120.0}
        Widget := MakeBadge(BadgeText)
    canvas{Slots := array{BadgeSlot}}
```

Items stack in the order of `Slots`, with later ones in front. An `overlay` is as large as its largest item, here the text plus its padding. The background uses `Fill` to cover that size.

## Behavior and notes
- Omitted alignments are `Center` in both directions (v44.00). Without `Fill`, the `color_block` stays at the size it asks for in the middle and does not cover the area behind the text.
- `Fill` is written separately for each direction. With only one of them the background becomes a band.
- There is no `ZOrder` here. The order of `Slots` decides what is in front.
- Put the padding on the slot of the text. On the background it would shrink the background instead.

## Declaration
```verse
# Slot for an overlay widget
overlay_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}
```

## Related
- [canvas_slot (how placement works)](../canvas_slot/README.md)
- [margin](../margin/README.md)
