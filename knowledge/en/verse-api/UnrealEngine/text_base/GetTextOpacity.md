# text_base.GetTextOpacity

> Summary: Gets the opacity of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the opacity of the displayed text.
GetTextOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTextOpacity with the default / DefaultTextOpacity := 0.4` → `default=1.000000 default0.4=0.400000`

## Specification (declarations)
- In the editor: the default is 1.0. Created with `DefaultTextOpacity := 0.4`, it is 0.4.
- In the editor: the value of `SetTextOpacity` can be read as is.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentOpacity(Text:text_base):float =
    Text.GetTextOpacity()
```
