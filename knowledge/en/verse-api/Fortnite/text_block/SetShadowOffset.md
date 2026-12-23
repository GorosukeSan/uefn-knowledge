# text_block.SetShadowOffset

> Summary: Sets the direction the shadow is cast.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Sets the direction the shadow is cast.
SetShadowOffset<native><public>(InShadowOffset:?(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → (2,3) → false` → `default=none set=(X=2.000000,Y=3.000000) cleared=none`
- Verified (v44.00, in the editor; Get read back and the screen before and after): screen: a shadow offset to the lower right

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }

setshadowoffset_example := class(creative_device):
    Label<localizes>:message = "影つきの文字"

    OnBegin<override>()<suspends>:void =
        Block := text_block{DefaultText := Label}
        Block.SetShadowOffset(option{vector2{X := 2.0, Y := 2.0}})
```
