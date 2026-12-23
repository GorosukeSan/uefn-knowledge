# text_block.SetShadowOffset

> 要約: 影が落ちる方向を設定する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the direction the shadow is cast.
SetShadowOffset<native><public>(InShadowOffset:?(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `既定 → (2,3) → false` → `default=none set=(X=2.000000,Y=3.000000) cleared=none`
- v44.00: 画面: 右下にずれた影

## 例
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
