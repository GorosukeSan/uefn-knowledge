# text_base.GetTextColor

> 要約: 文字の色を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the color of the displayed text.
GetTextColor<native><public>():color
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultTextColor := Green の GetTextColor` → `default=(R=0.000000,G=0.000000,B=0.000000) defaultGreen=(R=0.082672,G=0.175590,B=0.024076)`

## 仕様（宣言）
- 実機: 既定は黒 (0.0, 0.0, 0.0)。`DefaultTextColor := Green` で作ると (0.0827, 0.1756, 0.0241)。
- `color` は `/Verse.org/Colors` の型で、ACES 2065-1 色空間の線形 RGB（digest）。`NamedColors.Red` や sRGB で作った色を設定して読み戻すと、見慣れた 0〜1 の値ではなく ACES に変換された値が返る（実機）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

CurrentColor(Text:text_base):color =
    Text.GetTextColor()
```
