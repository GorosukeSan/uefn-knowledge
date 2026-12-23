# canvas

> 要約: ウィジェットを任意の位置に配置できるコンテナウィジェット。スロットの一覧 `Slots` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
canvas<native><public> := class<final>(widget):
    # The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]canvas_slot = external {}

    # Adds a new child slot to the canvas.
    AddWidget<native><public>(Slot:canvas_slot):void

    # Removes a slot containing the given widget.
    RemoveWidget<native><public>(Widget:widget):void
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slots` | `Slots<native><public>:[]canvas_slot = external {}` | The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddWidget](AddWidget.md) | Adds a new child slot to the canvas. |
| [RemoveWidget](RemoveWidget.md) | Removes a slot containing the given widget. |

## 仕様（宣言）
- `AddWidget` / `RemoveWidget` の後も `Slots` は更新されない。配置の確認は `GetParentWidget` で行う（実機）。
