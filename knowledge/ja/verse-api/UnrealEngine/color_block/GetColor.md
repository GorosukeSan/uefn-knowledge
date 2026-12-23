# color_block.GetColor

> 要約: 色ブロックの色を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the widget's color.
GetColor<native><public>():color
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultColor := Red の GetColor` → `default=(R=1.000018,G=0.999926,B=0.999927) defaultRed=(R=0.439638,G=0.089699,B=0.017510)`

## 仕様（宣言）
- `color` は `/Verse.org/Colors` の型で、ACES 2065-1 色空間の線形 RGB（digest）。`NamedColors.Red` や sRGB で作った色を設定して読み戻すと、見慣れた 0〜1 の値ではなく ACES に変換された値が返る（実機）。
- 実機: 何も指定しない既定の色は (R=1.000018, G=0.999926, B=0.999927)。白の ACES 値で、厳密な (1, 1, 1) ではない。比較に使うときは誤差を見込む。
- 実機: `DefaultColor := NamedColors.Red` で作ると読み戻しは (0.4396, 0.0897, 0.0175)。`NamedColors.Red` の ACES 値で、(1, 0, 0) ではない。
- `SetColor` した値の読み戻しも同じ ACES 値（実機）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:color_block):color =
    Block.GetColor()
```
