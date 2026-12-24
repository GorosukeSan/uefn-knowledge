# popup_dialog_device

> 要約: タイトル・説明・ボタンの付いたダイアログをプレイヤーの画面に出し、どのボタンが選ばれたかを受け取るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
購入の確認、行き先選び、ルールの説明のように、読んでもらって答えを1つもらう場面に使います。画面を自分で組まなくても選択肢を出せるのが利点です。

読ませるだけで答えが要らないなら[hud_message_device](../hud_message_device/README.md)、会話が枝分かれするなら[conversation_device](../conversation_device/README.md)が向いています。ダイアログの見た目や並びまで決めたいときは、VerseのUIで[選択肢のメニュー](../../../uefn/06_Samples/ChoiceMenu.md)を作ります。

## 使い方
文とボタンの数を先に決めてから、`Show(Agent)`で1人に見せます。答えは`RespondingButtonEvent`で、選んだ人とボタンの番号が一緒に届きます。次の例は、入場の前に確認のダイアログを出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

entry_confirm_device := class(creative_device):

    @editable
    EntryButton:button_device = button_device{}

    @editable
    Popup:popup_dialog_device = popup_dialog_device{}

    @editable
    ArenaTeleporter:teleporter_device = teleporter_device{}

    # 「入る」のボタンの番号
    @editable
    EnterIndex:int = 0

    TitleText<localizes>:message = "闘技場"
    DescriptionText<localizes>:message = "中に入ると、勝負がつくまで出られません。"
    EnterText<localizes>:message = "入る"
    CancelText<localizes>:message = "やめる"

    # 答えを待っている人
    var Waiting:[]agent = array{}
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Popup.SetTitleText(TitleText)
        Popup.SetDescriptionText(DescriptionText)
        Popup.SetButtonCount(2)
        Popup.SetButtonText(EnterText, 0)
        Popup.SetButtonText(CancelText, 1)
        set Subscriptions = array:
            EntryButton.InteractedWithEvent.Subscribe(OnEntryPressed)
            Popup.RespondingButtonEvent.Subscribe(OnAnswered)
            Popup.DismissedEvent.Subscribe(OnClosed)
            Popup.TimeOutEvent.Subscribe(OnClosed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntryPressed(Agent:agent):void =
        if (not Waiting.Find[Agent]):
            set Waiting += array{Agent}
        Popup.Show(Agent)

    OnAnswered(Agent:agent, ButtonIndex:int):void =
        set Waiting = Waiting.RemoveAllElements(Agent)
        if (ButtonIndex = EnterIndex):
            ArenaTeleporter.Teleport(Agent)

    OnClosed(Agent:agent):void =
        if (Waiting.Find[Agent]):
            set Waiting = Waiting.RemoveAllElements(Agent)
            Print("答えずに閉じました")
```

答えを受け取る関数は1つなので、番号で分けます。番号は`SetButtonText`と同じで、1つ目のボタンが`0`です。Escキーで閉じたときは、「デフォルトの戻るボタン」（*Default Back Button*）を押したことになります。デフォルトはボタン2なので、この例では「やめる」と同じ`1`が届きます。

`Show`と`Hide`は、`agent`を渡すとその人だけ、引数なしなら全員が対象です。

### 答えずに閉じたとき
ダイアログが閉じると`DismissedEvent`、時間切れになると`TimeOutEvent`が届きます。ただし`DismissedEvent`は、ボタンを押して閉じたときにも、`RespondingButtonEvent`に続いて届きます。これだけでは「答えずに閉じた」と判断できないので、上の例では答えを待っている人を`Waiting`に覚えておき、閉じたときにまだ残っていれば「答えなかった」としています。

時間切れがあるのは、「ダイアログのタイムアウトを使用」（*Use Dialog Timeout*）をオンにしたときだけです。デフォルトはオフなので、自動では閉じません。

Verseから`Hide`したときにも`DismissedEvent`は届きます（v44.00）。自分で隠した分を「答えなかった」に入れたくないなら、`Hide`の前に`Waiting`から外しておきます。

## 動きと注意点
- 文字数の目安は、タイトルが32文字、説明が350文字、ボタンが24文字までです。
- ボタンの文を空にすると「OK」と出ます。v44.00では、文を設定していないボタンを`GetButtonText`で読んだときも`OK`が返りました。
- `SetButtonCount`は、表示中のダイアログには反映されません。`Show`の前に呼びます。
- 無効の間に`Show`を呼んでも`ShownEvent`は届かず、後から有効にしただけでも届きませんでした（v44.00）。有効にしてから、もう一度`Show`を呼びます。
- 文は1台に1組なので、人によって違う文を同時に見せたいときは、デバイスを分けます。

## 宣言
```verse
# Used to create HUD text boxes that give players information, and allows responses to be customized to player choices.
popup_dialog_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when *Button <Index>* on this device is pushed by an `agent`.
    # Sends the `agent` that pushed the button.
    # Sends the `int` index of the button that was clicked.
    RespondingButtonEvent<public>:listenable(tuple(agent, int)) = external {}

    # Signaled when this device is shown to an `agent`.
    # Sends the `agent` looking at the popup.
    ShownEvent<public>:listenable(agent) = external {}

    # Signaled when this device is dismissed by an `agent`.
    # Sends the `agent` who dismissed the popup.
    DismissedEvent<public>:listenable(agent) = external {}

    # Signaled when this device times out while an `agent` is looking at it.
    # Sends the `agent` who was looking at the popup.
    TimeOutEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows the popup to `Agent`.
    Show<public>(Agent:agent):void = external {}

    # Shows the popup to all `agent`s in the experience.
    Show<public>():void = external {}

    # Hides the popup from `Agent`.
    Hide<public>(Agent:agent):void = external {}

    # Hides the popup from all `agent`s in the experience.
    Hide<public>():void = external {}

    # Sets the number of buttons this popup has.
    # Button Count is not updated on active Popups.
    SetButtonCount<public>(Count:int):void = external {}

    # Returns the *Button Text* for this popup at a specified index.
    GetButtonText<public>(Index:int)<transacts>:string = external {}

    # Sets the *Button Text* for a button at a specific index on this popup.
    #  * `Text` should be no more than `24` characters.
    #  * If `Text` is empty the button will show *OK* instead.
    #  * Button 1 uses `Index` 0.
    SetButtonText<public>(Text:message, Index:int):void = external {}

    # Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
    SetDescriptionText<public>(Text:message):void = external {}

    # Returns the *Description* text for this popup.
    GetDescriptionText<public>()<transacts>:string = external {}

    # Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
    SetTitleText<public>(Text:message):void = external {}

    # Returns the *Title* text for this popup.
    GetTitleText<public>()<transacts>:string = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RespondingButtonEvent` | `listenable(tuple(agent, int))` | ボタンが押されたときに届く。押した人と、ボタンの番号（1つ目が`0`）を渡す。 |
| `ShownEvent` | `listenable(agent)` | ダイアログが表示されたときに届く。見ている人を渡す。 |
| `DismissedEvent` | `listenable(agent)` | ダイアログが閉じたときに届く。ボタンを押して閉じたときも含む。閉じた人を渡す。 |
| `TimeOutEvent` | `listenable(agent)` | 見ている間に時間切れになったときに届く。見ていた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | ダイアログを出せるようにする。 |
| `Disable` | ダイアログを出せないようにする。 |
| `Show` | ダイアログを出す。`agent`を渡すとその人だけ、引数なしなら全員。 |
| `Hide` | ダイアログを隠す。`agent`を渡すとその人だけ、引数なしなら全員。 |
| `SetButtonCount` | ボタンの数を設定する。表示中のダイアログには反映されない。 |
| `SetButtonText` | 指定した番号のボタンの文を設定する（24文字まで）。1つ目が`0`。 |
| `GetButtonText` | 指定した番号のボタンの文を`string`で返す。 |
| `SetTitleText` | タイトルを設定する（32文字まで）。 |
| `GetTitleText` | タイトルを`string`で返す。 |
| `SetDescriptionText` | 説明を設定する（350文字まで）。 |
| `GetDescriptionText` | 説明を`string`で返す。 |

## 関連
- [選択肢のメニューを出して結果を受け取る](../../../uefn/06_Samples/ChoiceMenu.md)
- [入力・インタラクトのデバイスとcomponent](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
