# texture_block.SetImage

> 要約: 描画する画像を `InImage` に設定する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the image to render.
SetImage<native><public>(InImage:texture):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Assets }
using { /Verse.org/Simulation }

Swap(Block:texture_block, NewImage:texture):void =
    Block.SetImage(NewImage)
```
