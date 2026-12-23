# stack_box.AddWidget

> Summary: Add a new child slot to the stack box. Slots are added at the end.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Add a new child slot to the stack box. Slots are added at the end.
AddWidget<native><public>(Slot:stack_box_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget two to a vertical stack_box (one with Distribution 1.0) and add it to the screen` → `parentA=same parentB=same slotsField=0`
- Partially verified (v44.00, in the editor): `Another way to build: initialize a horizontal stack_box with Slots, then AddWidget, and compare the number of Slots and the parent` → `initialized with 1 slot: Slots length=1 parentOfInitial=none | after AddWidget: Slots length=1 parentOfNew=same` — second direction: at first, even after adding two with AddWidget to a vertical stack_box and putting it on screen, the number of Slots stayed 0, and the parent turned out to be the stack_box
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the third one lined up below

## Notes
- Even after AddWidget, the Slots field stays 0; check the parent with GetParentWidget.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Append(Box:stack_box, Item:widget):void =
    Box.AddWidget(stack_box_slot{Widget := Item, Distribution := option{1.0}})
```
