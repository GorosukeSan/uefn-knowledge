# overlay

> 要約: ウィジェットを重ねて表示するオーバーレイコンテナ。スロットの一覧 `Slots` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
    # The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]overlay_slot = external {}

    # Add a new child slot to the overlay. Slots are added at the end.
    AddWidget<native><public>(Slot:overlay_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]overlay_slot = external {}` | The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Add a new child slot to the overlay. Slots are added at the end. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget |

## 仕様（宣言）
- `overlay` は子を重ねて置く入れ物。`AddWidget` の説明に「スロットは末尾に足される」とある（digest）。後に足した子が手前に描かれるはずだが（UMG の overlay と同じ）、実機では未確認。
- `Slots:[]overlay_slot` は読み取り専用で、初期化にだけ使われる。`AddWidget` / `RemoveWidget` の後も `Slots` は更新されない（実機: AddWidget の後も Slots は 0 のまま、初期化で入れた 1 件は 1 のまま）。
