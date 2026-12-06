# stack_box_slot

> Summary: Slot for a stack_box widget
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |
| `HorizontalAlignment` | `HorizontalAlignment<native><public>:horizontal_alignment = external {}` | Horizontal alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widg |
| `VerticalAlignment` | `VerticalAlignment<native><public>:vertical_alignment = external {}` | Vertical alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widget |
| `Padding` | `Padding<native><public>:margin = external {}` | Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution. |
| `Distribution` | `Distribution<native><public>:?float = external {}` | The available space will be distributed proportionally. If not set, the slot will use the desired size of the widget. |
