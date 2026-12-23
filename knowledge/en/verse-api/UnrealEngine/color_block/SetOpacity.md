# color_block.SetOpacity

> Summary: Sets the widgets's opacity.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the widgets's opacity.
SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetOpacity(0.25) / SetDesiredSize of color_block → Get` → `opacity=0.250000 size=(X=10.000000,Y=20.000000)`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: at 0.4 the background showed through

## Specification (declarations)
- In the editor: `GetOpacity` after `SetOpacity(0.25)` is 0.25.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Fade(Block:color_block):void =
    # 0.0〜1.0 の範囲
    Block.SetOpacity(0.5)
```
