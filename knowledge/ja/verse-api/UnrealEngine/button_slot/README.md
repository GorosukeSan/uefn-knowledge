# button_slot

> 要約: `button` ウィジェット用のスロット構造体。子ウィジェット、水平・垂直の配置、パディングを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Slot for button widget.
button_slot<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |
| `HorizontalAlignment` | `HorizontalAlignment<native><public>:horizontal_alignment = external {}` | Horizontal alignment of the widget inside the slot. |
| `VerticalAlignment` | `VerticalAlignment<native><public>:vertical_alignment = external {}` | Vertical alignment of the widget inside the slot. |
| `Padding` | `Padding<native><public>:margin = external {}` | Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution. |
