# text_base
> Summary: The base type of [text_block](../../Fortnite/text_block/README.md). The settings for text, color, size and wrapping all live here.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
You cannot create this type itself. Create a `text_block` and use the fields and functions listed here directly on it.

You write the name yourself mainly as a parameter type, for a function that accepts any text widget.

## How to use it
Values at creation go into the `Default…` fields, and later changes use the `Set…` functions. Only `AutoWrap`, `WrapWidth` and `WrappingPolicy` are `var`, so change those with `set`.

This class takes the text of a countdown and makes it stand out from 10 seconds on.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

SecondsText<localizes>(Seconds:int):message = "{Seconds} seconds left"

countdown_label := class:
    # Pass a text_block when you create this
    Label:text_base
    HurrySeconds:int = 10

    # Call this every second
    Refresh(Seconds:int):void =
        Label.SetText(SecondsText(Seconds))
        if (Seconds <= HurrySeconds):
            Label.SetTextColor(NamedColors.Orange)
            Label.SetTextSize(56.0)
        else:
            Label.SetTextColor(NamedColors.White)
            Label.SetTextSize(36.0)
```

`SetText` only takes a `message`, so build text that contains a number with a `<localizes>` function ([localizing and building text](../../../uefn/03_UI_Presentation/UITextLocalization.md)).

## Behavior and notes
### Values when you write nothing
The text is empty, the color black, the size 32, the opacity 1.0, the justification `Left` and the overflow `Clip` (v44.00). Black text disappears in dark scenes, so always write a color.

### The size is not limited
`SetTextSize` accepts 0, negative numbers and even `NaN` as they are (v44.00). If you calculate the size, for example from a distance, `Clamp` it before passing it.

### Right alignment and ellipsis may not show
In v44.00, `Right` in a 600-wide slot left the text on the left, and `Ellipsis` in a 200-wide slot let the text run over without "…". To align text right, use `HorizontalAlignment` of the slot that holds it. For text placed directly in a `canvas_slot`, use `Alignment` and `Anchors`.

### Do not branch on values you read back
`GetTextColor` returns the color converted to another color space (ACES 2065-1). Text made with `NamedColors.Green` read back as about (0.08, 0.18, 0.02). `GetJustification` returns `Right` after you set `InvariantRight`. Keep the original value yourself instead of telling states apart by color or justification.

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
| Field | Type | Description |
| --- | --- | --- |
| `DefaultText` | `message` | Text at creation. Defaults to empty. |
| `DefaultTextColor` | `color` | Color at creation. Defaults to black. |
| `DefaultTextSize` | `float` | Size at creation. Defaults to 32. |
| `DefaultTextOpacity` | `type {_X:float where 0.000000 <= _X, _X <= 1.000000}` | Opacity at creation. 0.0 is transparent, 1.0 (default) is opaque. |
| `DefaultJustification` | `text_justification` | Justification at creation ([text_justification](../text_justification/README.md)). Defaults to `Left`. |
| `DefaultOverflowPolicy` | `text_overflow_policy` | What happens to text that does not fit, at creation ([text_overflow_policy](../text_overflow_policy/README.md)). Defaults to `Clip`. |
| `AutoWrap` | `logic` | If `true`, text wraps automatically at the width of its slot. |
| `WrapWidth` | `float` | Wraps text that exceeds this width (px). No effect at 0 or below. |
| `WrappingPolicy` | `text_wrapping_policy` | Where a line may break ([text_wrapping_policy](../text_wrapping_policy/README.md)). |

## Functions
| Function | Description |
| --- | --- |
| `SetText` | Changes the text. Also works before the widget is on screen. |
| `GetText` | Returns the current text as a `string`. |
| `SetTextColor` | Changes the color. |
| `GetTextColor` | Returns the color as ACES 2065-1 values. |
| `SetTextSize` | Changes the size. The value is not limited. |
| `GetTextSize` | Returns the size. |
| `SetTextOpacity` | Changes the opacity (0.0–1.0). |
| `GetTextOpacity` | Returns the opacity. |
| `SetJustification` | Changes the justification. |
| `GetJustification` | Returns the justification. `Invariant…` values come back as `Left` or `Right`. |
| `SetOverflowPolicy` | Changes what happens to text that does not fit. |
| `GetOverflowPolicy` | Returns what happens to text that does not fit. |

## Related
- [text_block (showing text, and shadows)](../../Fortnite/text_block/README.md)
- [Countdown HUD](../../../uefn/06_Samples/CountdownHud.md)
