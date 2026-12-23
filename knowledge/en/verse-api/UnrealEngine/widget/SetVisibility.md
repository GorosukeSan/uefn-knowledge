# widget.SetVisibility

> Summary: Shows or hides the `widget` without removing itself from the containing `player_ui`. See `widget_visibility` for details.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Shows or hides the `widget` without removing itself from the containing `player_ui`.
# See `widget_visibility` for details.
SetVisibility<native><public>(InVisibility:widget_visibility):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetVisibility(Collapsed) / SetEnabled(false) → Get` → `vis=Collapsed enabled=false`
- v44.00: `Default → parent Collapsed → parent Hidden → parent Visible → child Collapsed (GetVisibility of child and parent)` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## Specification (declarations)
- Doing `SetVisibility` on the parent does not change the child's `GetVisibility` (in the editor: with the parent set to `Collapsed` / `Hidden`, the child is `Visible`). The child's value changes only when written on the child.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Hide(Item:widget):void =
    # Collapsed は場所も詰める。Hidden は場所を残す
    Item.SetVisibility(widget_visibility.Collapsed)
```
