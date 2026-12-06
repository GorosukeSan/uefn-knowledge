# overlay

> Summary: Overlay is a container consisting of widgets stacked on top of each other.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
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
