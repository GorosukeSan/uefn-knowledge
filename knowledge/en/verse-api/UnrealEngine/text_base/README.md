# text_base

> Summary: Base widget for text widget.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Base widget for text widget.
text_base<native><public> := class<abstract>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<native><localizes><public>:message = external {}

    # The color of the displayed text. Used only during initialization of the widget and not modified by SetTextColor.
    DefaultTextColor<native><public>:color = external {}

    # The size of the displayed text. Used only during initialization of the widget and not modified by SetTextSize.
    DefaultTextSize<native><public>:float = external {}

    # The opacity of the displayed text. Used only during initialization of the widget and not modified by SetTextOpacity.
    DefaultTextOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The justification to display to the user. Used only during initialization of the widget and not modified by SetJustification.
    DefaultJustification<native><public>:text_justification = external {}

    # The policy that determine what happens when the text is longer than its allowed length.
    # Used only during initialization of the widget and not modified by SetOverflowPolicy.
    DefaultOverflowPolicy<native><public>:text_overflow_policy = external {}

    # Whether the text should be automatically wrapped.
    var AutoWrap<public>:logic = external {}

    # Whether text wraps onto a new line when it's length exceeds this width; if this value is zero or negative, no wrapping occurs.
    var WrapWidth<public>:float = external {}

    # The wrapping policy to determine where the line can be broken.
    var WrappingPolicy<public>:text_wrapping_policy = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # Sets the text justification in the widget.
    SetJustification<native><public>(InJustification:text_justification):void

    # Gets the text justification in the widget.
    GetJustification<native><public>():text_justification

    # Sets the policy that determine what happens when the text is longer than its allowed length.
    SetOverflowPolicy<native><public>(InOverflowPolicy:text_overflow_policy):void

    # Gets the policy that determine what happens when the text is longer than its allowed length.
    GetOverflowPolicy<native><public>():text_overflow_policy

    # Sets the color of the displayed text.
    SetTextColor<native><public>(InColor:color):void

    # Gets the color of the displayed text.
    GetTextColor<native><public>():color

    # Sets the size of the displayed text.
    SetTextSize<native><public>(InSize:float):void

    # Gets the size of the displayed text.
    GetTextSize<native><public>():float

    # Sets the opacity of the displayed text.
    SetTextOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the opacity of the displayed text.
    GetTextOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultText` | `DefaultText<native><localizes><public>:message = external {}` | The text to display to the user. Used only during initialization of the widget and not modified by SetText. |
| `DefaultTextColor` | `DefaultTextColor<native><public>:color = external {}` | The color of the displayed text. Used only during initialization of the widget and not modified by SetTextColor. |
| `DefaultTextSize` | `DefaultTextSize<native><public>:float = external {}` | The size of the displayed text. Used only during initialization of the widget and not modified by SetTextSize. |
| `DefaultTextOpacity` | `DefaultTextOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the displayed text. Used only during initialization of the widget and not modified by SetTextOpacity. |
| `DefaultJustification` | `DefaultJustification<native><public>:text_justification = external {}` | The justification to display to the user. Used only during initialization of the widget and not modified by SetJustification. |
| `DefaultOverflowPolicy` | `DefaultOverflowPolicy<native><public>:text_overflow_policy = external {}` | The policy that determine what happens when the text is longer than its allowed length. Used only during initialization of the widget and not modified by SetOve |
| `AutoWrap` | `var AutoWrap<public>:logic = external {}` | Whether the text should be automatically wrapped. |
| `WrapWidth` | `var WrapWidth<public>:float = external {}` | Whether text wraps onto a new line when it's length exceeds this width; if this value is zero or negative, no wrapping occurs. |
| `WrappingPolicy` | `var WrappingPolicy<public>:text_wrapping_policy = external {}` | The wrapping policy to determine where the line can be broken. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetText](SetText.md) | Sets the text displayed in the widget. |
| [GetText](GetText.md) | Gets the text currently in the widget. |
| [SetJustification](SetJustification.md) | Sets the text justification in the widget. |
| [GetJustification](GetJustification.md) | Gets the text justification in the widget. |
| [SetOverflowPolicy](SetOverflowPolicy.md) | Sets the policy that determine what happens when the text is longer than its allowed length. |
| [GetOverflowPolicy](GetOverflowPolicy.md) | Gets the policy that determine what happens when the text is longer than its allowed length. |
| [SetTextColor](SetTextColor.md) | Sets the color of the displayed text. |
| [GetTextColor](GetTextColor.md) | Gets the color of the displayed text. |
| [SetTextSize](SetTextSize.md) | Sets the size of the displayed text. |
| [GetTextSize](GetTextSize.md) | Gets the size of the displayed text. |
| [SetTextOpacity](SetTextOpacity.md) | Sets the opacity of the displayed text. |
| [GetTextOpacity](GetTextOpacity.md) | Gets the opacity of the displayed text. |

## Specification (declarations)
- Defaults in the editor: color is black (0, 0, 0), size 32.0, opacity 1.0, alignment `Left`, overflow `Clip`, and the text is empty.
