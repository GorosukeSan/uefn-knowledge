# texture_block.SetTiling

> 要約: 画像が割り当て領域より小さいときのタイリング方法を、水平・垂直それぞれ設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the tiling option when the image is smaller than the allocated size.
SetTiling<native><public>(InHorizontalTiling:image_tiling, InVerticalTiling:image_tiling):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: (Repeat, Stretch) を入れると、そのまま読み返せた。見た目は未確認。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

Tile(Block:texture_block):void =
    Block.SetTiling(image_tiling.Repeat, image_tiling.Stretch)
```
