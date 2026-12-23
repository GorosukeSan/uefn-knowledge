# stack_box

> Summary: Stack box is a container of a list of widgets stacked either vertically or horizontally.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
    # The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]stack_box_slot = external {}

    # The orientation of the stack box. Either stack widgets horizontal or vertical.
    Orientation<native><public>:orientation

    # Add a new child slot to the stack box. Slots are added at the end.
    AddWidget<native><public>(Slot:stack_box_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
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

## Specification (declarations)
- `Slots` stays 0 even after `AddWidget` (in the editor). The 1 put in at initialization stays 1, also after `AddWidget` (in the editor). Check the parent with `GetParentWidget`.
- Removing one with `RemoveWidget`, the parent of the removed widget is none and the parent of the remaining widgets stays stack_box (in the editor).
