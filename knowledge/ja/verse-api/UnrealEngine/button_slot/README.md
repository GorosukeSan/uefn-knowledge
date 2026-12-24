# button_slot
> 要約: [button](../button/README.md)の中身と、その置き方をまとめた値です。`button{Slot := button_slot{Widget := …}}`の形で渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
書く必要があるのは`Widget`だけです。揃えを省くと、縦も横も中央に置かれます。400×200のボタンに80×40の部品を入れると、真ん中に出ました（v44.00）。

中身をボタンいっぱいに広げたいときは、[HorizontalAlignment](../horizontal_alignment/README.md)と[VerticalAlignment](../vertical_alignment/README.md)を両方`Fill`にします。文字の周りに余白が欲しければ`Padding`です。単位は1920×1080の画面で考えたpxで、省くと0です。

作った後で中身を替えるときも、新しい`button_slot`を`button.SetWidget`に渡します。

## 宣言
```verse
# Slot for button widget.
button_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Widget` | `widget` | 中に入れる部品。必ず書く。 |
| `HorizontalAlignment` | `horizontal_alignment` | 横の揃え。デフォルトは`Center`。 |
| `VerticalAlignment` | `vertical_alignment` | 縦の揃え。デフォルトは`Center`。 |
| `Padding` | `margin` | 部品の周りの余白（px）。デフォルトは0。 |
