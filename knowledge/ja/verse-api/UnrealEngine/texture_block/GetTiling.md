# texture_block.GetTiling

> 要約: 水平・垂直それぞれの `image_tiling` を組にして返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the tiling option.
GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 既定は横も縦も Stretch。SetTiling の値が (横, 縦) の組で返る。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

IsRepeating(Block:texture_block):logic =
    Horizontal := Block.GetTiling()(0)
    if (Horizontal = image_tiling.Repeat):
        true
    else:
        false
```
