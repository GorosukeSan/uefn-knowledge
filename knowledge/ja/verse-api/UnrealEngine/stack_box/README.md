# stack_box

> 要約: ウィジェットを縦または横に並べるスタックボックスのコンテナ。スロットの一覧と向き `Orientation` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
    # The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]stack_box_slot = external {}

    # The orientation of the stack box. Either stack widgets horizontal or vertical.
    Orientation<native><public>:orientation

    # Add a new child slot to the stack box. Slots are added at the end.
    AddWidget<native><public>(Slot:stack_box_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]stack_box_slot = external {}` | The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget. |
| `Orientation` | `Orientation<native><public>:orientation` | The orientation of the stack box. Either stack widgets horizontal or vertical. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the stack box. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |

## 仕様（宣言）
- `AddWidget` の後も `Slots` は 0 のまま（実機）。初期化で入れた 1 件は 1 のまま `AddWidget` の後も 1（実機）。親の確認は `GetParentWidget` で行う。
- `RemoveWidget` で 1 つ外すと、外した widget の親は none、残りの widget の親は stack_box のまま（実機）。
