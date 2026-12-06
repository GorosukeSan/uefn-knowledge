# overlay.AddWidget

> Summary: Add a new child slot to the overlay. Slots are added at the end.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Add a new child slot to the overlay. Slots are added at the end.
AddWidget<native><public>(Slot:overlay_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget a color_block and a text_block to an overlay and read the parent and the number of Slots` → `parentA=same parentB=same slotsField=0`
- Partially verified (v44.00, in the editor): `Another way to build: initialize an overlay with Slots, then AddWidget, and compare the number of Slots and the parent` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — second direction: at first, calling AddWidget with color_block and text_block left the number of Slots at 0, and GetParentWidget showed the parent was an overlay

## Notes
- Even after AddWidget, the Slots field stays 0; check the parent with GetParentWidget.
