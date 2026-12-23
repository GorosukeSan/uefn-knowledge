# stack_box_slot

> 要約: `stack_box` ウィジェット用のスロット構造体。子ウィジェット、配置、パディング、配分 `Distribution` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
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

    # The available space will be distributed proportionally.
    # If not set, the slot will use the desired size of the widget.
    Distribution<native><public>:?float = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Widget` | `Widget<native><public>:widget` | The widget assigned to this slot. |
| `HorizontalAlignment` | `HorizontalAlignment<native><public>:horizontal_alignment = external {}` | Horizontal alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widg |
| `VerticalAlignment` | `VerticalAlignment<native><public>:vertical_alignment = external {}` | Vertical alignment of the widget inside the slot. This alignment is only applied after the layout space for the widget slot is created and determines the widget |
| `Padding` | `Padding<native><public>:margin = external {}` | Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution. |
| `Distribution` | `Distribution<native><public>:?float = external {}` | The available space will be distributed proportionally. If not set, the slot will use the desired size of the widget. |

## 実機での挙動
- 確認済み（v44.00 実機、値の読み出しと画面の 2 方向）: `stack_box_slot{Widget := W}` の揃えは `Center` / `Center`、`Padding` は全部 0・`Distribution` は `false`。画面でも、縦の stack_box では子が上から希望サイズのまま並び、横方向は中央に出た（横の stack_box では左から並び、縦方向が中央）。幅いっぱいに広げるなら `Fill` を書く。

## 仕様（宣言）
- 実機: 片方だけ `Distribution := 1.0` にした縦の stack_box を足して画面に載せられた（親は stack_box になった）。見た目の配分は未確認。
