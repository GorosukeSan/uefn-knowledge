# canvas_slot

> Summary: Slot for a canvas widget.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Slot for a canvas widget.
canvas_slot<native><public> := struct:
    # The border for the margin and how the widget is resized with its parent.
    # Values are defined between 0.0 and 1.0.
    Anchors<native><public>:anchors = external {}

    # The offset that defined the size and position of the widget.
    # When the anchors are well defined, the Offsets.Left represent the distance in pixels from the Anchors Minimum.X, the Offsets.Bottom represent the distance in pixel from the Anchors Maximum.Y, effectively controlling the desired widget size. When the anchors are not well defined, the Offsets.Left and Offsets.Top represent the widget position and Offsets.Right and Offset.Bottom represent the widget size.
    Offsets<native><public>:margin = external {}

    # When true we use the widget's desired size. The size calculated by the Offsets is ignored.
    SizeToContent<native><public>:logic = external {}

    # Alignment is the pivot/origin point of the widget.
    # Starting in the upper left at (0.0,0.0), ending in the lower right at (1.0,1.0).
    Alignment<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Z Order of this slot relative to other slots in this canvas panel.
    # Higher values are rendered last (and so they will appear to be on top)
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # The widget assigned to this slot.
    Widget<native><public>:widget
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Anchors` | `Anchors<native><public>:anchors = external {}` | The border for the margin and how the widget is resized with its parent. Values are defined between 0.0 and 1.0. |
| `Offsets` | `Offsets<native><public>:margin = external {}` | The offset that defined the size and position of the widget. When the anchors are well defined, the Offsets.Left represent the distance in pixels from the Ancho |
| `SizeToContent` | `SizeToContent<native><public>:logic = external {}` | When true we use the widget's desired size. The size calculated by the Offsets is ignored. |
| `Alignment` | `Alignment<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Alignment is the pivot/origin point of the widget. Starting in the upper left at (0.0,0.0), ending in the lower right at (1.0,1.0). |
| `ZOrder` | `ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}` | Z Order of this slot relative to other slots in this canvas panel. Higher values are rendered last (and so they will appear to be on top) |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |

## Specification (declarations)
- `Anchors` is `Minimum` and `Maximum` (both `vector2`). The range is 0.0 to 1.0 (digest). Out-of-range values such as `anchors{Minimum := vector2{X := -1.0, Y := 5.0}}` also compile. There may be no range check at runtime either, but this is not verified in the editor.
- When `SizeToContent` is `true`, the size of `Offsets` is ignored and the widget's desired size is used (digest). In `MakeCanvasSlot`, omitting `?Size` gives `true`, passing it gives `false` (in the editor).
