# popup_dialog_device

> 要約: プレイヤーに情報を伝える HUD のテキストボックスを作り、プレイヤーの選択に応じた返答を設定できるデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `RespondingButtonEvent` | `RespondingButtonEvent<public>:listenable(tuple(agent, int)) = external {}` | この device の *Button <Index>* を `agent` が押したときに通知する。ボタンを押した `agent` と、クリックされたボタンの `int` の番号を送る。 |
| `ShownEvent` | `ShownEvent<public>:listenable(agent) = external {}` | この device が `agent` に表示されたときに通知する。ポップアップを見ている `agent` を送る。 |
| `DismissedEvent` | `DismissedEvent<public>:listenable(agent) = external {}` | この device が `agent` によって閉じられたときに通知する。ポップアップを閉じた `agent` を送る。 |
| `TimeOutEvent` | `TimeOutEvent<public>:listenable(agent) = external {}` | `agent` が見ている間にこの device が時間切れになったときに通知する。ポップアップを見ていた `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | このデバイスを有効にする。 |
| [Disable](Disable.md) | このデバイスを無効にする。 |
| [Show](Show.md) | ポップアップを表示する。`Agent`を渡すと、そのプレイヤーに対してだけ表示する。 |
| [Hide](Hide.md) | ポップアップを非表示にする。`Agent`を渡すと、そのプレイヤーに対してだけ隠す。 |
| [SetButtonCount](SetButtonCount.md) | ポップアップが持つボタンの数を設定する。 |
| [GetButtonText](GetButtonText.md) | 指定した`Index`のボタンの*Button Text*を`string`で返す。 |
| [SetButtonText](SetButtonText.md) | ポップアップの指定した`Index`のボタンの*Button Text*を設定する。`Text`が空なら*OK*と表示される。ボタン1は`Index`が0。 |
| [SetDescriptionText](SetDescriptionText.md) | ポップアップの*Description*テキストを設定する。 |
| [GetDescriptionText](GetDescriptionText.md) | ポップアップの*Description*テキストを`string`で返す。 |
| [SetTitleText](SetTitleText.md) | ポップアップの*Title*テキストを設定する。 |
| [GetTitleText](GetTitleText.md) | ポップアップの*Title*テキストを`string`で返す。 |
