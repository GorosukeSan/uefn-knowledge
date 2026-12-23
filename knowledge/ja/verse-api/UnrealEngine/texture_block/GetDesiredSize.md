# texture_block.GetDesiredSize

> 要約: このウィジェットが表示されたいサイズ（`vector2`）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the size this widget desired to be displayed in.
GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 既定は (32, 32)。SetDesiredSize の値がそのまま返る。

## 仕様（宣言）
- `color_block` の既定は (32.0, 32.0)（実機）。この型の既定値は未確認。
- 希望サイズの意味は 3 つの種類（`color_block` / `texture_block` / `material_block`）で共通。実機の記録は `color_block` にだけある。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:texture_block):vector2 =
    Block.GetDesiredSize()
```
