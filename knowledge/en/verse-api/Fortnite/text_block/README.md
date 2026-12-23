# text_block

> Summary: Text block widget. Displays text to the user.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Text block widget. Displays text to the user.
text_block<native><public> := class<final>(text_base):
    # The direction the shadow is cast. Used only during initialization of the widget and not modified by SetShadowOffset.
    DefaultShadowOffset<native><public>:?(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The color of the shadow. Used only during initialization of the widget and not modified by SetShadowColor.
    DefaultShadowColor<native><public>:color = external {}

    # The opacity of the shadow. Used only during initialization of the widget and not modified by SetShadowOpacity.
    DefaultShadowOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # Sets the direction the shadow is cast.
    SetShadowOffset<native><public>(InShadowOffset:?(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the direction the shadow is cast.
    GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the color of the shadow.
    SetShadowColor<native><public>(InColor:color):void

    # Gets the color of the shadow.
    GetShadowColor<native><public>():color

    # Sets the opacity of the shadow.
    SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the opacity of the shadow.
    GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultShadowOffset` | `DefaultShadowOffset<native><public>:?(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The direction the shadow is cast. Used only during initialization of the widget and not modified by SetShadowOffset. |
| `DefaultShadowColor` | `DefaultShadowColor<native><public>:color = external {}` | The color of the shadow. Used only during initialization of the widget and not modified by SetShadowColor. |
| `DefaultShadowOpacity` | `DefaultShadowOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the shadow. Used only during initialization of the widget and not modified by SetShadowOpacity. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetShadowOffset](SetShadowOffset.md) | Sets the direction the shadow is cast. |
| [GetShadowOffset](GetShadowOffset.md) | Gets the direction the shadow is cast. |
| [SetShadowColor](SetShadowColor.md) | Sets the color of the shadow. |
| [GetShadowColor](GetShadowColor.md) | Gets the color of the shadow. |
| [SetShadowOpacity](SetShadowOpacity.md) | Sets the opacity of the shadow. |
| [GetShadowOpacity](GetShadowOpacity.md) | Gets the opacity of the shadow. |
