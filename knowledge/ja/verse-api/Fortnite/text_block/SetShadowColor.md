# text_block.SetShadowColor

> 要約: 影の色を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the color of the shadow.
SetShadowColor<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → 赤` → `default=(R=0.000000,G=0.000000,B=0.000000) set=(R=0.439638,G=0.089699,B=0.017510)`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 赤い影

## 例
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
