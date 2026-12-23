# text_button_base

> Summary: Button with text message common base class. Displays a button with a custom message string.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Button with text message common base class. Displays a button with a custom message string.
text_button_base<native><public> := class<abstract><epic_internal>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<localizes><native><public>:message = external {}

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultText` | `DefaultText<localizes><native><public>:message = external {}` | The text to display to the user. Used only during initialization of the widget and not modified by SetText. |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | The UI input action that will trigger the Click event of this button. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnClick](OnClick.md) | Subscribable event that fires when the button is clicked. |
| [SetText](SetText.md) | Sets the text displayed in the widget. |
| [GetText](GetText.md) | Gets the text currently in the widget. |

## Notes
- Because of `<epic_internal>`, it cannot be inherited or used directly from user code.
