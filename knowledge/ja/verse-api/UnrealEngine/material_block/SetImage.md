# material_block.SetImage

> 要約: 描画する画像を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the image to render.
SetImage<native><public>(InImage:material):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、GetImage と DefaultImage フィールドの両方が同じ値に変わった）: `既定 → SetImage(別の値を入れた material) → GetImage の値 → SetTint(赤)・SetDesiredSize(300, 200) → 読み返し → (-10, 0)` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) img=0.500000 | SetImage img=0.250000 DefaultImage=0.250000 | set size=(300.000000,200.000000) tint=(0.439638,0.089699,0.017510) | neg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510)`

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Swap(Block:material_block, NewImage:material):void =
    Block.SetImage(NewImage)
```
