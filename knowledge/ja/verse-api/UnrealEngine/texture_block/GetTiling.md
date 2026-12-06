# texture_block.GetTiling

> 要約: 水平・垂直それぞれの `image_tiling` を組にして返す。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Gets the tiling option.
GetTiling<native><public>():tuple(image_tiling, image_tiling)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
