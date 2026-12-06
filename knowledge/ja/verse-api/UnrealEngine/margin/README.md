# margin

> 要約: `widget` と隣接要素との外側の間隔を各辺ごとに指定する構造体。`Left`・`Top`・`Right`・`Bottom` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Specifies the gap outside each edge separating a `widget` from its neighbors.
# Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
margin<native><public> := struct<concrete><computes>:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Left` | `Left<native><public>:float = external {}` | The left edge spacing. |
| `Top` | `Top<native><public>:float = external {}` | The top edge spacing. |
| `Right` | `Right<native><public>:float = external {}` | The right edge spacing. |
| `Bottom` | `Bottom<native><public>:float = external {}` | The bottom edge spacing. |
