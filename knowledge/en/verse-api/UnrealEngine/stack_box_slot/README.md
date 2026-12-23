# stack_box_slot

> Summary: Slot for a stack_box widget
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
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

    # The available space will be distributed proportionally.
    # If not set, the slot will use the desired size of the widget.
    Distribution<native><public>:?float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |
| `HorizontalAlignment` | `HorizontalAlignment<native><public>:horizontal_alignment = external {}` | Horizontal alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widg |
| `VerticalAlignment` | `VerticalAlignment<native><public>:vertical_alignment = external {}` | Vertical alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widget |
| `Padding` | `Padding<native><public>:margin = external {}` | Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution. |
| `Distribution` | `Distribution<native><public>:?float = external {}` | The available space will be distributed proportionally. If not set, the slot will use the desired size of the widget. |

## Behavior in the editor
- Verified (v44.00, in the editor; 2 ways, reading the values and the screen): the alignment of `stack_box_slot{Widget := W}` is `Center` / `Center`, `Padding` is all 0 and `Distribution` is `false`. On screen too, in a vertical stack_box the children line up from the top at their desired size and appeared centered horizontally (in a horizontal stack_box they line up from the left, centered vertically). To stretch to full width, write `Fill`.

## Specification (declarations)
- In the editor: a vertical stack_box with only one side set to `Distribution := 1.0` could be added and shown on screen (the parent became stack_box). The visual distribution is not verified.
