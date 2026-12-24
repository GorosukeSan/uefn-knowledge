# overlay_slot

> 要約: [overlay](../overlay/README.md)に重ねる1枚分の設定です。下地を敷いて、その上に文字を置くときの余白とそろえ方を決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使い方
文字の長さに合わせて大きさが変わる、下地付きの札を作る例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

BadgeText<localizes>:message = "新記録を出しました"

# 下地付きの札
MakeBadge<public>(Text:message):overlay =
    overlay:
        Slots := array:
            overlay_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                VerticalAlignment := vertical_alignment.Fill
                Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
            overlay_slot:
                Padding := margin{Left := 24.0, Top := 12.0, Right := 24.0, Bottom := 12.0}
                Widget := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}

# 画面の上の中央へ置く
MakeBadgeScreen<public>():canvas =
    BadgeSlot := canvas_slot:
        Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.0}, Maximum := vector2{X := 0.5, Y := 0.0}}
        Alignment := vector2{X := 0.5, Y := 0.0}
        Offsets := margin{Top := 120.0}
        Widget := MakeBadge(BadgeText)
    canvas{Slots := array{BadgeSlot}}
```

`Slots`に書いた順に重なり、後の物が手前です。`overlay`は中で一番大きい物に合わせて広がるので、ここでは文字と余白を足した大きさになります。下地は`Fill`で、その大きさいっぱいに広がります。

## 動きと注意点
- そろえ方を省くと、縦も横も`Center`です（v44.00）。下地の`Fill`を忘れると、`color_block`がほしい大きさのまま中央に出て、文字の後ろに敷かれません。
- `Fill`は縦と横で別々に書きます。片方だけだと、帯のような形になります。
- 前後を変えるための`ZOrder`はありません。`Slots`の順番で決めます。
- 余白は、文字の側の`Padding`に付けます。下地の側に付けると、下地が内側へ縮みます。

## 宣言
```verse
# Slot for an overlay widget
overlay_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}
```

## 関連
- [canvas_slot（配置の考え方）](../canvas_slot/README.md)
- [margin](../margin/README.md)
