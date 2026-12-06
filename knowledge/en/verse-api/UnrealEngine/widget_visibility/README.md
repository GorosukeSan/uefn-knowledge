# widget_visibility

> Summary: Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
widget_visibility<native><public> := enum:
```

## Values
```verse
Visible  # The `widget` is visible and occupies layout space.
Collapsed  # The `widget` is invisible and does not occupy layout space.
Hidden  # The `widget` is invisible and occupies layout space.
```
