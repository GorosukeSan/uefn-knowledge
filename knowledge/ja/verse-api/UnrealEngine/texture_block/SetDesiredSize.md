# texture_block.SetDesiredSize

> 要約: このウィジェットが表示されたいサイズを `InDesiredSize` に設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the size this widget desired to be displayed in.
SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: (400, 400) も (-10, 0) もそのまま入り、丸められない（読み返し）。
- 確認済み（v44.00 実機、Get の読み返しと、画面の前後）: 画面: 150×150 → 300×100

## 仕様（宣言）
- `color_block.SetDesiredSize` と同じ宣言。`color_block` では負の値・0・-Inf・NaN も丸められずに保存された（実機）。この型では未確認。
- 希望サイズの意味は 3 つの種類（`color_block` / `texture_block` / `material_block`）で共通。実機の記録は `color_block` にだけある。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Resize(Block:texture_block):void =
    Block.SetDesiredSize(vector2{X := 64.0, Y := 64.0})
```
