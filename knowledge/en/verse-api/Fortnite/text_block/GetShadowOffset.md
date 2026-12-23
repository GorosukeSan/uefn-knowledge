# text_block.GetShadowOffset

> Summary: Gets the direction the shadow is cast.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI`

## Declaration
```verse
# Gets the direction the shadow is cast.
GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `A text_block created with DefaultShadowOffset := (1,1)` → `initField=(X=1.000000,Y=1.000000)`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/Diagnostics }

getshadowoffset_example := class(creative_device):
    Label<localizes>:message = "影つきの文字"

    OnBegin<override>()<suspends>:void =
        Block := text_block{DefaultText := Label}
        Shadow := Block.GetShadowOffset()
        if (Offset := Shadow?):
            Print("影のオフセット X={Offset.X}")
        else:
            Print("影のオフセットは未設定")
```
