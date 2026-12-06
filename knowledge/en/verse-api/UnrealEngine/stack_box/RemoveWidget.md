# stack_box.RemoveWidget

> Summary: Removes a slot containing the given widget
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Add two and RemoveWidget one` → `removedA parent=none keptB parent=same slotsField=0`
