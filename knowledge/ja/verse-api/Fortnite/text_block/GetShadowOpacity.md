# text_block.GetShadowOpacity

> 要約: 影の不透明度（0.0 から 1.0）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Gets the opacity of the shadow.
GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → 0.25 / DefaultShadowOpacity := 0.5 で作ったもの` → `default=0.000000 set0.25=0.250000 initField=0.500000`

## 例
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
