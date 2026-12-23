# text_base.GetText

> Summary: Gets the text currently in the widget.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the text currently in the widget.
GetText<native><public>():string
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetText with the default / DefaultText := hello, and GetText on screen` → `default=[] defaultText=[hello] onScreen=[hello]`

## Specification (declarations)
- In the editor: the default with nothing specified is an empty string (`[]`). Created with `DefaultText := hello`, it is `hello`. It is also `hello` after being added to the screen.
- In the editor: `GetText` right after `SetText` is the string that was set.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Current(Text:text_base):string =
    Text.GetText()
```
