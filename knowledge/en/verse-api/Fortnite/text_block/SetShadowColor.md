# text_block.SetShadowColor

> Summary: Sets the color of the shadow.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the color of the shadow.
SetShadowColor<native><public>(InColor:color):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → red` → `default=(R=0.000000,G=0.000000,B=0.000000) set=(R=0.439638,G=0.089699,B=0.017510)`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: a red shadow

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setshadowcolor_example := class(creative_device):
    Label<localizes>:message = "影つきの文字"

    OnBegin<override>()<suspends>:void =
        Block := text_block{DefaultText := Label}
        Block.SetShadowColor(NamedColors.Black)
```
