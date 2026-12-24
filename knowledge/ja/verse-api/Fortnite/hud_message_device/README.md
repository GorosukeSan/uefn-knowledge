# hud_message_device

> 要約: 画面に短いメッセージを出すデバイスです。全員にも1人だけにも出せて、文と表示時間は呼ぶたびに変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「コインが足りません」「開始まで3」のように、1〜2行の知らせを手早く出したいときに使います。ボタンを並べたり、残り体力をバーで見せたりする画面には向いていないので、その場合はVerseでUIを組みます（[プレイヤーごとの得点を画面に出す](../../../uefn/06_Samples/ScoreHud.md)）。

## 使い方
文が決まっているなら、詳細パネルに書いて`Show(Agent)`を呼ぶだけです。数字や名前を入れたい場合は、`message`を渡す形の`Show`を使います。

次の例は、エリアにいる間だけ注意を出し、出たら消します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

area_warning_device := class(creative_device):

    @editable
    DangerArea:volume_device = volume_device{}

    @editable
    WarningMessage:hud_message_device = hud_message_device{}

    WarningText<localizes>(Target:agent):message = "{Target}さん、この先は危険です"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DangerArea.AgentEntersEvent.Subscribe(OnEntered)
            DangerArea.AgentExitsEvent.Subscribe(OnExited)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEntered(Agent:agent):void =
        # 0.0 は、Hide を呼ぶまで出し続ける
        WarningMessage.Show(Agent, WarningText(Agent), ?DisplayTime := 0.0)

    OnExited(Agent:agent):void =
        WarningMessage.Hide(Agent)
```

`?DisplayTime := 0.0`は「消すまで出し続ける」という指定です。エリアの中にいる間や準備中のように、終わりをコードで決める表示に使い、`Hide`と組にします。退出やテレポートでは[volume_device](../volume_device/README.md)の「出た」イベントが来ないことがあるので、消し残りが困る表示なら、短い秒数で出し直す方が安全です。「アイテムを手に入れた」のように流れていく知らせは、2〜3秒を渡せば自動で消えます。

### 変わる値を入れる
`Show`に渡せるのは`message`型だけで、`string`は渡せません。`<localizes>`を付けた関数を作り、引数を文の中に入れます。`agent`をそのまま引数にすると、プレイヤーの名前が入ります（[UIの文言とローカライズ](../../../uefn/03_UI_Presentation/UITextLocalization.md)）。

### 文を設定しておいて出す
`SetText`で文を入れておき、後から`Show()`で出すこともできます。ただし、設定した文はデバイスに1つだけです。人によって違う文を出すなら、毎回`message`を渡す方が、ほかの人の文と混ざりません。

## 動きと注意点
- 同じデバイスで次の文を出すと、前の文と入れ替わります。カウントダウンには都合がいい動きです。残り時間と案内のように同時に見せたい物は、デバイスを分けて置きます。
- 分けて置いたのに片方しか出ない場合は、詳細パネルの「レイヤー」（*Layer*）を見てください。同じ番号のデバイスどうしは、一度に1つしか表示されません。
- 表示時間を渡さないと、デバイスに設定した時間になります。置いたままだと5秒でした（v44.00）。`SetDisplayTime`で変えた値は、その後の全員の表示に効きます。1回だけ変えたい場合は`?DisplayTime`で渡します。
- `SetText`で設定する文は150文字までで、それより長い分は切られます。
- `ShowMessageEvent`と`HideMessageEvent`は、表示された・消えたことを`agent`付きで知らせます。

## 宣言
```verse
# Used to show custom HUD messages to one or more `agent`s.
hud_message_device<public> := class<concrete><final>(creative_device_base):
    # Shows the currently set HUD *Message* on `Agent`s screen. Will replace any previously active message.
    # Use this when the device is setup to target specific `agent`s.
    Show<public>(Agent:agent):void = external {}

    # Shows the currently set *Message* HUD message on screen. Will replace any previously active message.
    Show<public>():void = external {}

    # Hides the HUD message.
    Hide<public>():void = external {}

    @available {MinUploadedAtFNVersion := 3100}
    # Hides the currently set HUD *Message* on `Agent`s screen.
    # Use this when the device is setup to target specific `agent`s.
    Hide<public>(Agent:agent):void = external {}

    # Displays a Custom message to a specific *Agent* that you define.Setting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
    Show<public>(Agent:agent, Message:message, ?DisplayTime:float = external {}):void = external {}

    # Displays a Custom message that you define for all PlayersSetting *DisplayTime* to `0.0` will display the HUD message persistently.If not defined, or less than `0.0` the message will show for the time set on the device.
    Show<public>(Message:message, ?DisplayTime:float = external {}):void = external {}

    # Sets the time (in seconds) the HUD message will be displayed. `0.0` will display the HUD message persistently.
    SetDisplayTime<public>(Time:float):void = external {}

    # Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
    GetDisplayTime<public>()<transacts>:float = external {}

    # Sets the *Message* to be displayed when the HUD message is activated. `Text` is clamped to 150 characters.
    SetText<public>(Text:message):void = external {}

    # Clears all queued *Messages* from all players that are affected by this HUD Message Device.
    ClearAllMessages<public>():void = external {}

    # Called when a *Message* has been Shown on-screen. Returns an `Agent` if it was Shown on a specified `Agent`'s screen.
    ShowMessageEvent<public>:listenable(agent) = external {}

    # Called when a *Message* has been Hidden on-screen. Returns an `Agent` if it was Hidden from a specified `Agent`'s screen.
    HideMessageEvent<public>:listenable(agent) = external {}

    # Called when all queued *Messages* from all players that are affected by this HUD Message Device have been cleared.
    ClearAllMessagesEvent<public>:listenable(agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ShowMessageEvent` | `listenable(agent)` | メッセージが表示されたときに届く。 |
| `HideMessageEvent` | `listenable(agent)` | メッセージが消えたときに届く。 |
| `ClearAllMessagesEvent` | `listenable(agent)` | たまっていたメッセージが全部消されたときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Show` | メッセージを出す。`Agent`を渡すとその人だけ、`Message`を渡すとその文、`?DisplayTime`を渡すとその秒数で出す。 |
| `Hide` | 出ているメッセージを消す。`Agent`を渡すと、その人の画面だけから消す。 |
| `SetDisplayTime` | 表示する秒数を設定する。`0.0`で出し続ける。 |
| `GetDisplayTime` | 設定してある秒数を返す。 |
| `SetText` | 次の`Show`で出す文を設定する（150文字まで）。 |
| `ClearAllMessages` | このデバイスが受け持つ全員から、たまっているメッセージを消す。 |

## 関連
- [待機・プレイ中・結果をきれいに切り替える](../../../uefn/06_Samples/StateMachine.md)
- [HUDメッセージ（learn.gorosuke.net）](https://learn.gorosuke.net/device/show/hud-message/)
