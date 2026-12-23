# canvas.RemoveWidget

> Summary: Removes a slot containing the given widget.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Removes a slot containing the given widget.
RemoveWidget<native><public>(Widget:widget):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `AddWidget → RemoveWidget, RemoveWidget again, RemoveWidget of a widget that is not a child` → `afterRemove parent=none slotsField=0 removeTwice/notChild=no error`
- v44.00: screen: only the removed button disappeared

## Specification (declarations)
- In the editor: the parent after removal is none. `Slots` stays 0.
- In the editor: doing `RemoveWidget` again on the same widget, or passing a widget that is not a child, caused no error (nothing happens). The caller does not need to check whether it is in there.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Remove(Root:canvas, Item:widget):void =
    Root.RemoveWidget(Item)
```
