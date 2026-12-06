# stack_box

> Summary: Stack box is a container of a list of widgets stacked either vertically or horizontally.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]stack_box_slot = external {}` | The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget. |
| `Orientation` | `Orientation<native><public>:orientation` | The orientation of the stack box. Either stack widgets horizontal or vertical. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the stack box. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |
