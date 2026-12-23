# text_block.GetShadowOpacity

> Summary: Gets the opacity of the shadow.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the opacity of the shadow.
GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → 0.25 / one created with DefaultShadowOpacity := 0.5` → `default=0.000000 set0.25=0.250000 initField=0.500000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

getshadowopacity_example := class(creative_device):
    Label<localizes>:message = "影つきの文字"

    OnBegin<override>()<suspends>:void =
        Block := text_block{DefaultText := Label}
        Print("影の不透明度 {Block.GetShadowOpacity()}")
```
