# text_base.GetTextSize

> Summary: Gets the size of the displayed text.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the size of the displayed text.
GetTextSize<native><public>():float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetTextSize with the default / DefaultTextSize := 30` → `default=32.000000 default30=30.000000`

## Specification (declarations)
- In the editor: the default is 32.0. Created with `DefaultTextSize := 30`, it is 30.0.
- In the editor: the value of `SetTextSize` can be read as is (negative and 0 too).

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentSize(Text:text_base):float =
    Text.GetTextSize()
```
