# material_block.SetTint

> 要約: 画像にかけるティントを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the tint applied to the image.
SetTint<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 → SetImage(別の値を入れた material) → GetImage の値 → SetTint(赤)・SetDesiredSize(300, 200) → 読み返し → (-10, 0)` → `default size=(32.000000,32.000000) tint=(1.000018,0.999926,0.999927) img=0.500000 | SetImage img=0.250000 DefaultImage=0.250000 | set size=(300.000000,200.000000) tint=(0.439638,0.089699,0.017510) | neg size=(-10.000000,0.000000) tint=(0.439638,0.089699,0.017510)`
- 確認済み（v44.00 実機、GetTint の読み返しと、画面の色）: 画面: 元がマゼンタのマテリアルに赤の Tint → 赤（元の色に掛かる）

## 仕様（宣言）
- `color` は `/Verse.org/Colors` の型で、ACES 2065-1 色空間の線形 RGB（digest）。`NamedColors.Red` や sRGB で作った色を設定して読み戻すと、見慣れた 0〜1 の値ではなく ACES に変換された値が返る（実機）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Tint(Block:material_block):void =
    Block.SetTint(NamedColors.Orange)
```
