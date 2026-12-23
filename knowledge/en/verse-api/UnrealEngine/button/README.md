# button

> Summary: Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
button<native><public> := class<final>(widget):
    # The child widget of the button. Used only during initialization of the widget and not modified by SetSlot.
    Slot<native><public>:button_slot

    # Sets the child widget slot.
    SetWidget<native><public>(InSlot:button_slot):void

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    HighlightEvent<public>():listenable(widget_message) = external {}

    UnhighlightEvent<public>():listenable(widget_message) = external {}

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Slot` | `Slot<native><public>:button_slot` | The child widget of the button. Used only during initialization of the widget and not modified by SetSlot. |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | The UI input action that will trigger the Click event of this button. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetWidget](SetWidget.md) | Sets the child widget slot. |
| [OnClick](OnClick.md) | Subscribable event that fires when the button is clicked. |
| [HighlightEvent](HighlightEvent.md) |  |
| [UnhighlightEvent](UnhighlightEvent.md) |  |
