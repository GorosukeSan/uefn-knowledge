# overlay.RemoveWidget

> Summary: Removes a slot containing the given widget
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddWidget → RemoveWidget and read the parent and the number of Slots` → `afterRemove parent=none slotsField=0`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: only the green underneath disappeared and the text on top remained

## Specification (declarations)
- In the editor: the parent after removal is none, and `Slots` stays 0.
- In `canvas.RemoveWidget`, removing the same widget again, or passing a widget that is not a child, caused no error (in the editor). Whether `overlay` behaves the same is not verified in the editor.
- The other children of `overlay` after removal remain and keep the overlay as parent (checked in the editor for `stack_box`).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Root:overlay, Item:widget):void =
    Root.RemoveWidget(Item)
```
