# button

> 要約: 単一の子ウィジェットスロットを持つコンテナで、クリックされると OnClick イベントを発するボタンウィジェット。`Slot` と `TriggeringInputAction` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
button<native><public> := class<final>(widget):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slot` | `Slot<native><public>:button_slot` | The child widget of the button. Used only during initialization of the widget and not modified by SetSlot. |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | The UI input action that will trigger the Click event of this button. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetWidget](SetWidget.md) | Sets the child widget slot. |
| [OnClick](OnClick.md) | Subscribable event that fires when the button is clicked. |
| [HighlightEvent](HighlightEvent.md) |  |
| [UnhighlightEvent](UnhighlightEvent.md) |  |
