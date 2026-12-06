# stack_box_slot

> 要約: `stack_box` ウィジェット用のスロット構造体。子ウィジェット、配置、パディング、配分 `Distribution` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |
| `HorizontalAlignment` | `HorizontalAlignment<native><public>:horizontal_alignment = external {}` | Horizontal alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widg |
| `VerticalAlignment` | `VerticalAlignment<native><public>:vertical_alignment = external {}` | Vertical alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widget |
| `Padding` | `Padding<native><public>:margin = external {}` | Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution. |
| `Distribution` | `Distribution<native><public>:?float = external {}` | The available space will be distributed proportionally. If not set, the slot will use the desired size of the widget. |
