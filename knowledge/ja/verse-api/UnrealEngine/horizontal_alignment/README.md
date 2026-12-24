# horizontal_alignment

> 要約: もらった場所の中で、ウィジェットを左・中央・右のどこに置くか、幅いっぱいに広げるかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

| 値 | 置き方 | よく使う場面 |
| --- | --- | --- |
| `Center` | 中央。スロットで省いたときの値 | 見出し、ボタンの文字 |
| `Left` | 左端 | 一覧の項目名 |
| `Right` | 右端 | 数値 |
| `Fill` | 幅いっぱいに広げる | 下地、一覧の行 |

[stack_box_slot](../stack_box_slot/README.md)・[overlay_slot](../overlay_slot/README.md)・[button_slot](../button_slot/README.md)の`HorizontalAlignment`に渡します。[canvas_slot](../canvas_slot/README.md)では使わず、`Alignment`の数値で決めます。

`Left`にしても動かないときは、スロットの幅がウィジェットと同じで、寄せる余りがありません。親を`Fill`にするか、`Distribution`で場所を広げます。

複数行の文章の行そろえは、これではなく`text_block`の`DefaultJustification`で決めます。

## 宣言
```verse
# `widget` horizontal alignment mode.
horizontal_alignment<native><public> := enum:
    # Center `widget` horizontally within the slot.
    Center
    # Align `widget` to the left of the slot.
    Left
    # Align `widget` to the right of the slot.
    Right
    # `widget` fills the slot horizontally.
    Fill
```

## 関連
- [vertical_alignment](../vertical_alignment/README.md)
