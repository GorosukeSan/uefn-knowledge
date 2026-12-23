# color_block.GetOpacity

> Summary: Gets the widget's opacity.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Gets the widget's opacity.
GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetOpacity with the default / DefaultOpacity := 0.3` → `default=1.000000 default0.3=0.300000`

## Specification (declarations)
- In the editor: the default is 1.0. Created with `DefaultOpacity := 0.3`, it is 0.3.
- In the editor: 0.25 after `SetOpacity(0.25)`.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:color_block):float =
    Block.GetOpacity()
```
