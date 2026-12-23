# text_block.SetShadowOpacity

> Summary: Sets the opacity of the shadow.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the opacity of the shadow.
SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Default shadow offset of text_block and SetShadowOpacity(0.5)` → `offsetDefault=none opacity=0.500000`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: the shadow appeared at 1.0

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setshadowopacity_example := class(creative_device):
    Label<localizes>:message = "影つきの文字"

    OnBegin<override>()<suspends>:void =
        Block := text_block{DefaultText := Label}
        Block.SetShadowOpacity(0.5)
```
