# button.SetWidget

> Summary: Sets the child widget slot.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the child widget slot.
SetWidget<native><public>(InSlot:button_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Create with T1 in a Slot, swap to T2 with SetWidget, and check the parent` → `initial child parent=none | after SetWidget: old=none new=same slotField=T1`
