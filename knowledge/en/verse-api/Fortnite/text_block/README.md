# text_block

> Summary: Text block widget. Displays text to the user.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Text block widget. Displays text to the user.
text_block<native><public> := class<final>(text_base):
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
