# button.UnhighlightEvent

> Summary: button.UnhighlightEvent
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
UnhighlightEvent<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to UnhighlightEvent, add with InputMode All and SetFocus → RemoveWidget` → `unhighlightsAfterRemove=0`

## Specification (declarations)
- In the editor: added it, did `SetFocus`, then did `RemoveWidget`, but `UnhighlightEvent` never arrived. Just removing it from the screen does not count as "highlight removed".
- The code that changes the highlight look should stop waiting when the display goes away (run it alongside the closed notification with `race`). Since `UnhighlightEvent` did not arrive on removal (in the editor), do not rely only on `UnhighlightEvent` to restore the original look; also write it at removal.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.UnhighlightEvent().Subscribe(OnUnhighlight)

OnUnhighlight(Message:widget_message):void =
    Print("unhighlighted")
```
