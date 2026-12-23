# stack_box.RemoveWidget

> Summary: Removes a slot containing the given widget
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes a slot containing the given widget
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Add two and RemoveWidget one` → `removedA parent=none keptB parent=same slotsField=0`
- v44.00: screen: the first one disappeared and the rest moved up

## Specification (declarations)
- In the editor: after adding 2 and removing 1, the parent of the removed one is none and the parent of the remaining one stays stack_box.
- `Slots` stays 0 after removal (in the editor).
- A removed widget can be put into another container (another `stack_box`) again with `AddWidget`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Box:stack_box, Item:widget):void =
    Box.RemoveWidget(Item)
```
