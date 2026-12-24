# button

> 要約: 単一の子ウィジェットスロットを持つコンテナで、クリックされると OnClick イベントを発するボタンウィジェット。`Slot` と `TriggeringInputAction` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Button is a container of a single child widget slot and fires the OnClick event when the button is clicked.
button<native><public> := class<final>(widget):
    # The child widget of the button. Used only during initialization of the widget and not modified by SetSlot.
    Slot<native><public>:button_slot

    # Sets the child widget slot.
    SetWidget<native><public>(InSlot:button_slot):void

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    HighlightEvent<public>():listenable(widget_message) = external {}

    UnhighlightEvent<public>():listenable(widget_message) = external {}

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Slot` | `Slot<native><public>:button_slot` | ボタンの子ウィジェット。ウィジェットの初期化時にだけ使われ、SetSlot では書き換わらない。 |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | このボタンの Click イベントを発生させる UI の入力アクション。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetWidget](SetWidget.md) | button の中身の widget を差し替える。 |
| [OnClick](OnClick.md) | button が押されたときのイベント（widget_message）。 |
| [HighlightEvent](HighlightEvent.md) |  |
| [UnhighlightEvent](UnhighlightEvent.md) |  |
