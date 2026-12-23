# canvas

> Summary: Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
canvas<native><public> := class<final>(widget):
    # The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]canvas_slot = external {}

    # Adds a new child slot to the canvas.
    AddWidget<native><public>(Slot:canvas_slot):void

    # Removes a slot containing the given widget.
    RemoveWidget<native><public>(Widget:widget):void
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]canvas_slot = external {}` | The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds a new child slot to the canvas. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget. |

## Specification (declarations)
- `Slots` is not updated even after `AddWidget` / `RemoveWidget`. Check the layout with `GetParentWidget` (in the editor).
