# button.HighlightEvent

> Summary: button.HighlightEvent
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
HighlightEvent<public>():listenable(widget_message) = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to HighlightEvent, add with InputMode All and SetFocus, wait 0.2 seconds` → `highlightsAfterSetFocus=0`

## Specification (declarations)
- From the name, it is thought to notify when it is "highlighted", such as by mouse hover or gamepad focus. In the editor (v43.00), a plain `button` does not change its look on mouse or focus, so wait for this notification and change the border color and so on yourself.
- In the editor: just adding with `InputMode All` and doing `player_ui.SetFocus`, `HighlightEvent` never arrived (within a 0.2 second wait). `SetFocus` from a program does not trigger this notification.
- With `widget_message.Player` you can tell which player highlighted it.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Watch(Item:button):cancelable =
    Item.HighlightEvent().Subscribe(OnHighlight)

OnHighlight(Message:widget_message):void =
    Print("highlighted")
```
