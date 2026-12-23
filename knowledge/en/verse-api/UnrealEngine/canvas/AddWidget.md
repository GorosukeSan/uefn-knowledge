# canvas.AddWidget

> Summary: Adds a new child slot to the canvas.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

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
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the blue square added later appeared

## Specification (declarations)
- You can add them in a loop with shifted positions: `for (I := 0..2): C.AddWidget(MakeCanvasSlot(W, vector2{X := 1.0*I, Y := 0.0}))`. (On adding the same W several times, in the editor: adding the same `text_block` twice causes no error.)

## Notes
- Even after AddWidget, the Slots field stays 0; check the parent with GetParentWidget.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Place(Root:canvas, Item:widget):void =
    Root.AddWidget(MakeCanvasSlot(Item, vector2{X := 100.0, Y := 50.0}))
```
