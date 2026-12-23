# text_base.SetTextColor

> 要約: 文字の色を設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the color of the displayed text.
SetTextColor<native><public>(InColor:color):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足さずに Yellow、画面上で Cyan を設定して読む` → `offScreen(Yellow)=(R=0.822626,G=0.903140,B=0.129047) onScreen(Cyan)=(R=0.560379,G=0.910227,B=0.982417)`
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 白 → 黄

## 仕様（宣言）
- `color` は `/Verse.org/Colors` の型で、ACES 2065-1 色空間の線形 RGB（digest）。`NamedColors.Red` や sRGB で作った色を設定して読み戻すと、見慣れた 0〜1 の値ではなく ACES に変換された値が返る（実機）。
- 実機: `Yellow` を設定して (0.8226, 0.9031, 0.1290)、`Cyan` を設定して (0.5604, 0.9102, 0.9824) と読み戻せた（画面に足していなくても効く）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Warn(Text:text_base):void =
    Text.SetTextColor(NamedColors.Red)
```
