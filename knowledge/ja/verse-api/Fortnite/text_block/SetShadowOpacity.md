# text_block.SetShadowOpacity

> 要約: 文字の影（オフセット・色・不透明度）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Sets the opacity of the shadow.
SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `text_block の既定の影オフセットと SetShadowOpacity(0.5)` → `offsetDefault=none opacity=0.500000`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 1.0 で影が出た

## 例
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
