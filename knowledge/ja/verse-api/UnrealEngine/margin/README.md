# margin

> 要約: `widget` と隣接要素との外側の間隔を各辺ごとに指定する構造体。`Left`・`Top`・`Right`・`Bottom` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Specifies the gap outside each edge separating a `widget` from its neighbors.
# Distance is measured in units where `1.0` unit is the width of a pixel at 1080p resolution.
margin<native><public> := struct<concrete><computes>:
    # The left edge spacing.
    Left<native><public>:float = external {}

    # The top edge spacing.
    Top<native><public>:float = external {}

    # The right edge spacing.
    Right<native><public>:float = external {}

    # The bottom edge spacing.
    Bottom<native><public>:float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Left` | `Left<native><public>:float = external {}` | The left edge spacing. |
| `Top` | `Top<native><public>:float = external {}` | The top edge spacing. |
| `Right` | `Right<native><public>:float = external {}` | The right edge spacing. |
| `Bottom` | `Bottom<native><public>:float = external {}` | The bottom edge spacing. |

## 仕様（宣言）
- `MakeCanvasSlot` で `?Size` を渡すと `Offsets` は `(Position.X, Position.Y, Size.X, Size.Y)` になる（実機: offsets=(L=100,T=50,R=200,B=40)）。Right と Bottom に入るのは右端・下端の座標ではなく、幅と高さ。
- `margin` の 4 つは `float` なので、NaN や Inf も型としては入る。実機での扱いは未確認。
