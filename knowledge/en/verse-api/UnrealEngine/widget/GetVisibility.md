# widget.GetVisibility

> Summary: Returns the current `widget_visibility` state.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the current `widget_visibility` state.
GetVisibility<native><public>():widget_visibility
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetVisibility of a child with the default / after SetVisibility(Hidden) / when the parent is Collapsed` → `default=Visible afterHidden=Hidden childWhenParentCollapsed=Hidden` (this was after writing Hidden on the child itself, so the parent's effect is not visible)
- Verified (v44.00, in the editor; agrees in 2 states, not added to the screen and added): `A canvas not added to the screen and its child: default → parent Collapsed → parent Hidden → parent Visible → child Collapsed (GetVisibility of child and parent)` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`
- Verified (v44.00, in the editor; agrees in 2 states, not added to the screen and added): `The same sequence with a canvas added to player_ui (removed at the end)` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## Specification (declarations)
- The value written with `SetVisibility` can be read as is (in the editor: wrote Hidden and read Hidden).
- The default is `Visible` (in the editor). It can be read even on a widget not yet added to the screen.
- The child's `GetVisibility` returns only the value written on the child itself and is not affected by the parent's visibility (in the editor: even with the parent set to `Collapsed` / `Hidden`, the child stays `Visible`; the same with a canvas added to the screen). To check whether the child is actually visible, walk up the parents too. An earlier `childWhenParentCollapsed=Hidden` was only reading the `Hidden` written to the child before.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

IsShown(Item:widget):logic =
    Visibility := Item.GetVisibility()
    if (Visibility = widget_visibility.Visible):
        true
    else:
        false
```
