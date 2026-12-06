# color_block

> Summary: A solid color widget.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `DefaultColor` | `DefaultColor<native><public>:color = external {}` | The color of the widget. Used only during initialization of the widget and not modified by SetColor. |
| `DefaultOpacity` | `DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}` | The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity. |
| `DefaultDesiredSize` | `DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetColor](SetColor.md) | Sets the widget's color. |
| [GetColor](GetColor.md) | Gets the widget's color. |
| [SetOpacity](SetOpacity.md) | Sets the widgets's opacity. |
| [GetOpacity](GetOpacity.md) | Gets the widget's opacity. |
| [SetDesiredSize](SetDesiredSize.md) | Sets the size this widget desired to be displayed in. |
| [GetDesiredSize](GetDesiredSize.md) | Gets the size this widget desired to be displayed in. |
