# text_button_base

> 要約: テキスト付きボタンの共通抽象基底クラス。表示テキストの初期値（`DefaultText`）とトリガーとなる入力アクションを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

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
| `DefaultText` | `DefaultText<localizes><native><public>:message = external {}` | ユーザーに表示するテキスト。ウィジェットの初期化時にのみ使われ、SetText では変更されない。 |
| `TriggeringInputAction` | `var TriggeringInputAction<public>:?input_action(logic) = external {}` | このボタンの Click イベントを発生させる UI の入力アクション。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnClick](OnClick.md) | ボタンがクリックされたときに通知されるイベント。`widget_message` を送る。 |
| [SetText](SetText.md) | ボタンの文字を設定する（GetText は string）。 |
| [GetText](GetText.md) | ウィジェットに現在入っているテキストを返す。 |

## 注意点
- `<epic_internal>` のためユーザーコードから直接継承・利用できない。
