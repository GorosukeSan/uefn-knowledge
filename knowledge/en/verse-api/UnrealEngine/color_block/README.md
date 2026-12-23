# color_block

> Summary: A solid color widget.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
    # The color of the widget. Used only during initialization of the widget and not modified by SetColor.
    DefaultColor<native><public>:color = external {}

    # The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity.
    DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the widget's color.
    SetColor<native><public>(InColor:color):void

    # Gets the widget's color.
    GetColor<native><public>():color

    # Sets the widgets's opacity.
    SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the widget's opacity.
    GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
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

## Specification (declarations)
- Defaults in the editor: color is white (about (1.0, 1.0, 1.0) in ACES), opacity 1.0, desired size (32.0, 32.0).
- `color` is of type `/Verse.org/Colors`, linear RGB in the ACES 2065-1 color space (digest). If you set a color made with `NamedColors.Red` or sRGB and read it back, you get values converted to ACES, not the familiar 0 to 1 values (in the editor).
