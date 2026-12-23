# color_block.GetDesiredSize

> 要約: 色ブロックの希望サイズを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the size this widget desired to be displayed in.
GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultDesiredSize := (5,6) の GetDesiredSize` → `default=(X=32.000000,Y=32.000000) default(5,6)=(X=5.000000,Y=6.000000)`

## 仕様（宣言）
- 実機: 既定は (32.0, 32.0)。`DefaultDesiredSize := (5, 6)` で作ると (5, 6)。
- `SetDesiredSize` で書いた値がそのまま読める。負の値・0・1e9・-Inf・NaN も丸められずに読み戻せる（実機）。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:color_block):vector2 =
    Block.GetDesiredSize()
```
