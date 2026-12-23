# widget.SetEnabled

> Summary: Enables or disables whether the `player` can interact with this `widget`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Enables or disables whether the `player` can interact with this `widget`.
SetEnabled<native><public>(InIsEnabled:logic):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `SetEnabled(false) → true on a button_loud on screen` → `onScreen: false->false true->true`
- v44.00: screen: the disabled button turned gray and faded

## Specification (declarations)
- The digest description is "toggles whether the player can operate this widget". Setting `false` does not change the visual visibility (`widget_visibility`). Appearance and operation are separate methods.
- Even with the parent set to `SetEnabled(false)`, the child's `IsEnabled` stays `true` (in the editor; the same with overlay, stack_box and canvas nesting). To stop the children too, call `SetEnabled(false)` on each child.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Lock(Item:widget):void =
    Item.SetEnabled(false)
```
