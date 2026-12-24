# text_overflow_policy

> Summary: What happens to text that does not fit: cut it off, or replace the rest with an ellipsis.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
On a widget built on [text_base](../text_base/README.md), use `DefaultOverflowPolicy` when creating it and `SetOverflowPolicy` later. This makes a label that ends long names with an ellipsis.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

MakeNameLabel(Name:message):text_block =
    text_block:
        DefaultText := Name
        DefaultTextColor := NamedColors.White
        DefaultOverflowPolicy := text_overflow_policy.Ellipsis
```

## Behavior and notes
- The default is `Clip`.
- In a box 200 wide, `Ellipsis` sometimes let the text run over instead of ending in an ellipsis (v44.00). For text of unknown length, such as names, shorten the text itself or wrap it with `AutoWrap`.

## Declaration
```verse
# Text overflow policy values:
# Clip: Overflowing text will be clipped.
# Ellipsis: Overflowing text will be replaced with an ellipsis.
text_overflow_policy<native><public> := enum:
    Clip
    Ellipsis
```

## Values
| Value | Meaning |
| --- | --- |
| `Clip` | Cut off what does not fit |
| `Ellipsis` | Replace what does not fit with an ellipsis |

## Related
- [text_base](../text_base/README.md)
- [text_wrapping_policy](../text_wrapping_policy/README.md)
