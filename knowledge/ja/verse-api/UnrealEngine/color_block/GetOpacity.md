# color_block.GetOpacity

> 要約: 色ブロックの不透明度（0〜1）を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the widget's opacity.
GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultOpacity := 0.3 の GetOpacity` → `default=1.000000 default0.3=0.300000`

## 仕様（宣言）
- 実機: 既定は 1.0。`DefaultOpacity := 0.3` で作ると 0.3。
- 実機: `SetOpacity(0.25)` 後は 0.25。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Read(Block:color_block):float =
    Block.GetOpacity()
```
