# overlay

> Summary: Overlay is a container consisting of widgets stacked on top of each other.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
    # The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]overlay_slot = external {}

    # Add a new child slot to the overlay. Slots are added at the end.
    AddWidget<native><public>(Slot:overlay_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]overlay_slot = external {}` | The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the overlay. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |

## Specification (declarations)
- `overlay` is a container that stacks its children. The description of `AddWidget` says "the slot is added at the end" (digest). A child added later should be drawn in front (as with the UMG overlay), but this is not verified in the editor.
- `Slots:[]overlay_slot` is read-only and used only for initialization. `Slots` is not updated even after `AddWidget` / `RemoveWidget` (in the editor: Slots stays 0 after AddWidget, and the 1 put in at initialization stays 1).
