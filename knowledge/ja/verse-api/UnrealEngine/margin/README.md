# margin

> 要約: 左・上・右・下の4つの長さをまとめた値です。余白として使う場所と、位置と大きさとして使う場所があり、意味が変わります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 渡す場所と意味
| 渡す場所 | `Left`・`Top` | `Right`・`Bottom` |
| --- | --- | --- |
| [stack_box_slot](../stack_box_slot/README.md)・[overlay_slot](../overlay_slot/README.md)の`Padding` | 左と上の余白 | 右と下の余白 |
| [canvas_slot](../canvas_slot/README.md)の`Offsets`（基準が1点） | 基準からのずれ | 幅と高さ |
| [canvas_slot](../canvas_slot/README.md)の`Offsets`（引き伸ばすとき） | 左と上のすき間 | 右と下のすき間 |

長さは1920×1080の画面での1ピクセルを1とする単位で、省いた辺は0です。

## 使い方
4辺とも同じ余白や、左右・上下でそろえた余白は何度も書くので、小さな関数にしておくと読みやすくなります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Temporary/UI }

# 4辺とも同じ
UniformMargin<public>(Size:float)<computes>:margin =
    margin{Left := Size, Top := Size, Right := Size, Bottom := Size}

# 左右と上下でそろえる
SymmetricMargin<public>(Horizontal:float, Vertical:float)<computes>:margin =
    margin{Left := Horizontal, Top := Vertical, Right := Horizontal, Bottom := Vertical}
```

`Padding := UniformMargin(16.0)`のように使います。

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

## 関連
- [canvas_slot（配置の考え方）](../canvas_slot/README.md)
