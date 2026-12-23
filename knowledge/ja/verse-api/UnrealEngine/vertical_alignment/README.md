# vertical_alignment

> 要約: `widget` の垂直方向の配置モードを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# `widget` vertical alignment mode.
vertical_alignment<native><public> := enum:
    # Center `widget` vertically within the slot.
    Center
    # Align `widget` to the top of the slot.
    Top
    # Align `widget` to the bottom of the slot.
    Bottom
    # `widget` fills the slot vertically.
    Fill
```

## 仕様（宣言）
- `stack_box` の `Orientation` が `Vertical` のとき、主軸は縦。`Distribution` は主軸の余白の分け方で、`VerticalAlignment` は `Distribution` でもらった領域の中での位置になる（digest の「揃えは領域ができた後」から読める。実機では未確認）。
