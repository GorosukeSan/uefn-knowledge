# widget.SetEnabled

> Summary: Enables or disables whether the `player` can interact with this `widget`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Enables or disables whether the `player` can interact with this `widget`.
SetEnabled<native><public>(InIsEnabled:logic):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetEnabled(false) → true on a button_loud on screen` → `onScreen: false->false true->true`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the disabled button turned gray and faded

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
