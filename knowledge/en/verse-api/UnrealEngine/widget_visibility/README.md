# widget_visibility

> Summary: Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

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

## Behavior in the editor
- Verified (v44.00, in the editor; agrees in 2 states, not added to the screen and added): `Default → parent Collapsed → parent Hidden → parent Visible → child Collapsed (GetVisibility of child and parent)` → `start child=Visible parent=Visible | parentCollapsed child=Visible parent=Collapsed | parentHidden child=Visible parent=Hidden | parentVisible child=Visible parent=Visible | childCollapsed child=Collapsed parent=Visible`

## Specification (declarations)
- `Visible`: visible and also takes up layout space. The default (in the editor: `GetVisibility` of a widget with nothing set is `Visible`).
- Even with `Hidden` / `Collapsed` set on the parent, the child's `GetVisibility` stays the child's own value (default `Visible`) (in the editor).
