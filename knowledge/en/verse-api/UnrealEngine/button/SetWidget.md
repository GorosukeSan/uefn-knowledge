# button.SetWidget

> Summary: Sets the child widget slot.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the child widget slot.
SetWidget<native><public>(InSlot:button_slot):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Create with T1 in a Slot, swap to T2 with SetWidget, and check the parent` → `initial child parent=none | after SetWidget: old=none new=same slotField=T1`

## Specification (declarations)
- In the editor: the parent of the new replacement content became `button`, and the parent of the old content became none. The old content is not destroyed and can be reused in another container.
- In the editor: even after `SetWidget`, the `Slot` field still held the content first put in (`slotField=T1`). As the digest says it "does not change with `SetSlot`"; to know the current content, use a reference you keep or `GetParentWidget`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SetLabel(Item:button, Label:widget):void =
    # ボタンの中身を差し替える
    Item.SetWidget(button_slot{Widget := Label})
```
