# button.SetWidget

> Summary: Sets the child widget slot.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the child widget slot.
SetWidget<native><public>(InSlot:button_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Create with T1 in a Slot, swap to T2 with SetWidget, and check the parent` → `initial child parent=none | after SetWidget: old=none new=same slotField=T1`

## Specification (declarations)
- In the editor: the parent of the new replacement content became `button`, and the parent of the old content became none. The old content is not destroyed and can be reused in another container.
- In the editor: even after `SetWidget`, the `Slot` field still held the content first put in (`slotField=T1`). As the digest says it "does not change with `SetSlot`"; to know the current content, use a reference you keep or `GetParentWidget`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SetLabel(Item:button, Label:widget):void =
    # Replace the contents of the button
    Item.SetWidget(button_slot{Widget := Label})
```
