# text_base.SetText

> Summary: Sets the text displayed in the widget.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetText → SetText → GetText on a text_block not added to the screen` → `notAdded: before=a after=b`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: changed LEFT → RIGHT

## Specification (declarations)
- In the editor: even on a `text_block` not added to the screen, it could be read back with `GetText` after `SetText` (a → b).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

ScoreText<localizes>(Score:int):message = "スコア: {Score}"

ShowScore(Text:text_base, Score:int):void =
    # 文字列ではなく message を渡す
    Text.SetText(ScoreText(Score))
```
