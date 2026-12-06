# widget.GetVisibility

> Summary: Returns the current `widget_visibility` state.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Returns the current `widget_visibility` state.
GetVisibility<native><public>():widget_visibility
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetVisibility of a child with the default / after SetVisibility(Hidden) / when the parent is Collapsed` → `default=Visible afterHidden=Hidden childWhenParentCollapsed=Hidden`
