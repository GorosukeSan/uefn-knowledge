# vertical_alignment

> 要約: もらった場所の中で、ウィジェットを上・中央・下のどこに置くか、高さいっぱいに広げるかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

| 値 | 置き方 | よく使う場面 |
| --- | --- | --- |
| `Center` | 中央。スロットで省いたときの値 | アイコンと文字を並べた行 |
| `Top` | 上端 | 高さの違うカードを並べるとき |
| `Bottom` | 下端 | 大きい数字の横の単位 |
| `Fill` | 高さいっぱいに広げる | 背景、縦の区切り線 |

使う場所は[horizontal_alignment](../horizontal_alignment/README.md)と同じです。

縦に並べる`stack_box`では、上から詰めて並ぶため、1つ1つの高さに余りがありません。`Bottom`にしても動かないので、下へ寄せたいスロットに`Distribution := option{1.0}`を付けて、先に場所を広げます（[stack_box_slot](../stack_box_slot/README.md)）。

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

## 関連
- [horizontal_alignment](../horizontal_alignment/README.md)
