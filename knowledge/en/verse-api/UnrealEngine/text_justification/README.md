# text_justification
> Summary: Chooses how the lines of a text are aligned. Pass it to `DefaultJustification` or `SetJustification` of a `text_block`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Choosing a value
| Value | Alignment |
| --- | --- |
| `Left` | Left. Becomes right in languages written right to left. The default |
| `Center` | Center |
| `Right` | Right. Becomes left in languages written right to left |
| `InvariantLeft` | Left in every language |
| `InvariantRight` | Right in every language |

`Left` and `Right` swap automatically in languages read from the right, such as Arabic. Leave normal text at `Left` and it follows the language. Choose `Invariant…` only for things that must stay on the same side, such as a column of numbers.

This aligns lines within the text. To move the widget itself to the right of its slot, use [HorizontalAlignment](../horizontal_alignment/README.md) of the slot. In v44.00, `Right` in a 600-wide slot left the text on the left, so decide on the slot for a single line as well. A [canvas_slot](../canvas_slot/README.md) has no `HorizontalAlignment`; use `Alignment` and `Anchors` there.

After setting `InvariantRight`, `GetJustification()` returns `Right`. You cannot read back which of the two you set.

## Declaration
```verse
# Text justification values:
# Left: Justify the text logically to the left based on current culture.
# Center: Justify the text in the center.
# Right: Justify the text logically to the right based on current culture.
# The Left and Right value will flip when the local culture is right-to-left.
text_justification<native><public> := enum:
    Left
    Center
    Right
    InvariantLeft
    InvariantRight
```
