# text_base.SetText

> Summary: Sets the text displayed in the widget.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GetText → SetText → GetText on a text_block not added to the screen` → `notAdded: before=a after=b`
- v44.00: screen: changed LEFT → RIGHT

## Specification (declarations)
- In the editor: even on a `text_block` not added to the screen, it could be read back with `GetText` after `SetText` (a → b).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

ScoreText<localizes>(Score:int):message = "Score: {Score}"

ShowScore(Text:text_base, Score:int):void =
    # Pass a message, not a string
    Text.SetText(ScoreText(Score))
```
