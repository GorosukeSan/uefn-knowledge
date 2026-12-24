# widget_visibility
> Summary: Chooses whether a widget is shown, hidden while keeping its space, or hidden with its space closed up. Pass it to `widget.SetVisibility`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Choosing a value
| Value | Shown | Space | Good for |
| --- | --- | --- | --- |
| `Visible` | Yes | Takes it | The normal state, and the value when you set nothing |
| `Hidden` | No | Keeps it | A line that comes and goes, such as "Not enough coins" |
| `Collapsed` | No | Closes it up | Removing unused rows from a list |

The difference is clear inside a `stack_box`. With `Collapsed` the rows below move up, so choose `Hidden` where buttons must not shift each time something hides.

Hiding a parent also hides what is inside it, but `GetVisibility()` of a child returns the child's own value. `Visible` does not mean that it can be seen on the screen ([widget](../widget/README.md)).

## Declaration
```verse
# Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
widget_visibility<native><public> := enum:
    # The `widget` is visible and occupies layout space.
    Visible
    # The `widget` is invisible and does not occupy layout space.
    Collapsed
    # The `widget` is invisible and occupies layout space.
    Hidden
```
