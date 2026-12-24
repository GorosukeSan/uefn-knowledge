# button_slot
> Summary: The content of a [button](../button/README.md) and how it is placed. Pass it as `button{Slot := button_slot{Widget := …}}`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Only `Widget` is required. Without alignment the content is centered both ways: an 80×40 widget in a 400×200 button appeared in the middle (v44.00).

To stretch the content over the whole button, set both [HorizontalAlignment](../horizontal_alignment/README.md) and [VerticalAlignment](../vertical_alignment/README.md) to `Fill`. For space around text, use `Padding`. It is in pixels on a 1920×1080 screen and defaults to 0.

To change the content later, pass a new `button_slot` to `button.SetWidget`.

## Declaration
```verse
# Slot for button widget.
button_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Widget` | `widget` | The widget inside. Required. |
| `HorizontalAlignment` | `horizontal_alignment` | Horizontal placement. Defaults to `Center`. |
| `VerticalAlignment` | `vertical_alignment` | Vertical placement. Defaults to `Center`. |
| `Padding` | `margin` | Space around the widget (px). Defaults to 0. |
