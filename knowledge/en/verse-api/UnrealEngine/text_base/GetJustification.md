# text_base.GetJustification

> Summary: Gets the text justification in the widget.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the text justification in the widget.
GetJustification<native><public>():text_justification
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GetJustification with the default / DefaultJustification := Right` → `default=Left defaultRight=Right`

## Specification (declarations)
- The return value is `text_justification`. Of the 5 values, those returned on read are `Left` / `Center` / `Right` (`Invariant...` is folded into `Left` / `Right`; in the editor).
- In the editor: the default is `Left`. Created with `DefaultJustification := Right`, it is `Right`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

IsCentered(Text:text_base):logic =
    Justification := Text.GetJustification()
    if (Justification = text_justification.Center):
        true
    else:
        false
```
