# anchors

> 要約: `widget` の親に対する位置とサイズを決めるアンカーを表す構造体。最小側 `Minimum` と最大側 `Maximum` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# The anchors of a `widget` determine its the position and sizing relative to its parent.
# `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
anchors<native><public> := struct<concrete><computes>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Minimum` | `Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`. |
| `Maximum` | `Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`. |
