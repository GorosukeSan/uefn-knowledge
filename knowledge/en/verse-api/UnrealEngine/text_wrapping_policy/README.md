# text_wrapping_policy

> Summary: Where a line may be broken when text wraps.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
Set it on `WrappingPolicy` of a [text_base](../text_base/README.md). Turn wrapping itself on with `AutoWrap` or `WrapWidth`. This wraps a long ID that has no spaces at a width of 300.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

MakeIdLabel(IdText:message):text_block =
    text_block:
        DefaultText := IdText
        DefaultTextColor := NamedColors.White
        WrapWidth := 300.0
        WrappingPolicy := text_wrapping_policy.PerCharacter
```

Leave ordinary text on `LineBreak`. With `PerCharacter`, a line can end in the middle of a word.

## Declaration
```verse
# Text wrapping policy values:
# LineBreak: Allows breaking a line only at line-break iterator for wrapping.
# PerCharacter: Allows breaking a line after any character for wrapping.
text_wrapping_policy<native><public> := enum:
    LineBreak
    PerCharacter
```

## Values
| Value | Meaning |
| --- | --- |
| `LineBreak` | Break only where a line break is allowed, such as between words |
| `PerCharacter` | Break after any character |

## Related
- [text_base](../text_base/README.md)
- [text_overflow_policy](../text_overflow_policy/README.md)
