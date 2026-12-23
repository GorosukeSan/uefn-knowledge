# button.OnClick

> Summary: Subscribable event that fires when the button is clicked.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Subscribable event that fires when the button is clicked.
OnClick<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe with OnClick() and show it on screen for 0.2 seconds (not pressed)` → `subscribed ok, clicksWithoutInput=0`

## Specification (declarations)
- `widget_message` has two read-only fields: `Player` (the player who pressed) and `Source` (the widget that was pressed). Since `Source` is of type `widget`, it needs a type check to be used as `button`.
- In the editor: just showing it for 0.2 seconds without pressing, the click count stays 0 (as expected).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.OnClick().Subscribe(OnClicked)

OnClicked(Message:widget_message):void =
    Print("clicked")
```
