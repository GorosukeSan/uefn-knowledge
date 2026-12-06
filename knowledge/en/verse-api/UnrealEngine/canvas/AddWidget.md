# canvas.AddWidget

> Summary: Adds a new child slot to the canvas.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Adds a new child slot to the canvas.
AddWidget<native><public>(Slot:canvas_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget the same text_block twice, number of Slots, check the parent on screen, add on screen` → `slotsField=0 parentIsCanvas=same sameWidgetTwice=no error`
- Partially verified (v44.00, in the editor): `A different construction: after initializing the canvas with Slots, AddWidget and compare the number of Slots with the parent (GetParentWidget)` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — Other direction: at first, calling AddWidget twice with the same text_block left the Slots count at 0, and GetParentWidget showed the parent was the canvas

## Notes
- Even after AddWidget, the Slots field stays 0; check the parent with GetParentWidget.
