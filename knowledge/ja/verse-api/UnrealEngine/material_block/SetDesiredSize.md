# material_block.SetDesiredSize

> 要約: ウィジェットが表示されたいサイズを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → SetImage(別の値を入れた material) → GetImage の値 → SetTint(赤)・SetDesiredSize(300, 200) → 読み返し → (-10, 0)` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) img=0.500000 | SetImage img=0.250000 DefaultImage=0.250000 | set size=(300.000000,200.000000) tint=(0.439638,0.089699,0.017510) | neg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510)`

## 仕様（宣言）
- `color_block.SetDesiredSize` と同じ宣言。`color_block` では負の値・0・-Inf・NaN も丸められずに保存された（実機）。この型では未確認。
- 希望サイズの意味は 3 つの種類（`color_block` / `texture_block` / `material_block`）で共通。実機の記録は `color_block` にだけある。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:material_block):void =
    Block.SetDesiredSize(vector2{X := 64.0, Y := 64.0})
```
