# canvas

> Summary: Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
canvas<native><public> := class<final>(widget):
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
