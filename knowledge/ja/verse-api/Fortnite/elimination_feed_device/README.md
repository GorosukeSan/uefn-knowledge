# elimination_feed_device

> 要約: 撃破の通知が流れる欄（エリミネーションフィード）に、自分で決めた文を流すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「誰々が宝を見つけた」のように、進行を止めずに全体の流れとして知らせたいときに使います。読み逃してほしくない指示には、画面に大きく出る[hud_message_device](../hud_message_device/README.md)を選びます。

## 使い方
流す文はエディタで決めます。Verseには文を変える関数が無いので（v44.10）、文の種類だけデバイスを置きます。次の例は、宝箱を開けた人がいることを流します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

treasure_news_device := class(creative_device):

    @editable
    ChestButton:button_device = button_device{}

    @editable
    TreasureFeed:elimination_feed_device = elimination_feed_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ChestButton.InteractedWithEvent.Subscribe(OnOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpened(Agent:agent):void =
        TreasureFeed.Activate(Agent)
```

きっかけになった人がいるときは、`Activate(Agent)`で渡します。引数なしの`Activate()`は時間切れのような「誰でもない」出来事に使う形で、エディタの*Activated by Team / Class*を`All`にしておく必要があります。

## 宣言
```verse
# Used to send custom messages to the elimination feed.
elimination_feed_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates this device. `Agent` is used as the instigator of the action.
    Activate<public>(Agent:agent):void = external {}

    # Activates this device.
    # Requires *Activated by Team / Class* be set to `All`.
    Activate<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Activate` | 文を流す。きっかけの人を渡す形と、引数なしの形がある。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [画面に文を出すhud_message_device](../hud_message_device/README.md)
