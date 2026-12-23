# text_button_base

> 要約: テキスト付きボタンの共通抽象基底クラス。表示テキストの初期値（`DefaultText`）とトリガーとなる入力アクションを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI`

## 宣言
```verse
# Button with text message common base class. Displays a button with a custom message string.
text_button_base<native><public> := class<abstract><epic_internal>(widget):
    # The text to display to the user. Used only during initialization of the widget and not modified by SetText.
    DefaultText<localizes><native><public>:message = external {}

    # Subscribable event that fires when the button is clicked.
    OnClick<public>():listenable(widget_message) = external {}

    # Sets the text displayed in the widget.
    SetText<native><public>(InText:message):void

    # Gets the text currently in the widget.
    GetText<native><public>():string

    # The UI input action that will trigger the Click event of this button.
    var TriggeringInputAction<public>:?input_action(logic) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DefaultText` | `DefaultText<localizes><native><public>:message = external {}` | The text to display to the user. Used only during initialization of the widget and not modified by SetText. |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | The UI input action that will trigger the Click event of this button. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnClick](OnClick.md) | Subscribable event that fires when the button is clicked. |
| [SetText](SetText.md) | Sets the text displayed in the widget. |
| [GetText](GetText.md) | Gets the text currently in the widget. |

## 注意点
- `<epic_internal>` のためユーザーコードから直接継承・利用できない。
