# player_reference_device

> 要約: プレイヤーを1人だけ覚えて、その人のホログラムと、撃破数などの成績を映すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
首位の人を広場に映す、王様役の人をみんなに知らせる、といった「いま注目の1人」を見せる場面に使います。何の成績を追うかは詳細パネルで決めます。

人を覚えるだけなら、`var King:?agent = false`のような変数で十分です。このデバイスを使うのは、姿や数字を見せたいときです。

## 使い方
王座のボタンを押した人を映し、その人の成績が動くたびに音を鳴らします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

king_display_device := class(creative_device):

    @editable
    ThroneButton:button_device = button_device{}

    @editable
    KingDisplay:player_reference_device = player_reference_device{}

    @editable
    StatSound:audio_player_device = audio_player_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            ThroneButton.InteractedWithEvent.Subscribe(OnThronePressed)
            KingDisplay.TrackedStatChangedEvent.Subscribe(OnStatChanged)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnThronePressed(Agent:agent):void =
        # すでに王様なら、登録し直さない
        if (not KingDisplay.IsReferenced[Agent]):
            KingDisplay.Register(Agent)

    OnStatChanged(King:agent):void =
        StatSound.Play()
```

追いかける成績は、詳細パネルの「トラッキングする統計データ」（*Stat to Track*）で選びます。デフォルトは「なし」なので、撃破数やスコアなどに変えておかないと、`TrackedStatChangedEvent`は届きません。

`Register`を呼ぶと、前の人と入れ替わります。いま映しているのが誰かは、`GetAgent`か、特定の人かどうかを調べる`IsReferenced`で分かります。誰も映さない状態に戻すのは`Clear`です。

成績の値は`GetStatValue`で`int`として読めます。変わったときに知りたいなら、繰り返し読まずに`TrackedStatChangedEvent`をサブスクライブします。渡されるのは人だけなので、値は届いた後に`GetStatValue`で読みます。

## 動きと注意点
- 登録のたびに`AgentUpdatedEvent`が届きます。すでに誰かいるときは`AgentReplacedEvent`も届き、これは同じ人を登録し直したときも同じです（v44.00）。王様が替わった回数を数えるなら、先に`IsReferenced`で同じ人を除きます。
- `Activate`の説明は、digestでは「ラウンドやゲームを終える」です。v44.00で呼んだときは、ゲームは続き、`ActivatedEvent`が届いただけでした。ラウンドを終わらせる目的なら、[end_game_device](../end_game_device/README.md)を使います。
- `ActivatedEvent`が届くのは、有効で、人が登録されているときだけです（v44.00）。
- 無効の間に`Register`を呼んだときは、`AgentUpdatedEvent`も`AgentUpdateFailsEvent`も届きませんでした（v44.00）。先に`Enable`してから登録し、入れ替わったかは`IsReferenced`で確かめます。

## 宣言
```verse
# Used to relay `agent` statistics to other devices and `agent`s. Can transmit statistics such as elimination count, eliminated count, or scores when certain conditions are met. Can also project a hologram of the `agent` and display text that can be altered in various positions and curvatures.
player_reference_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated.
    # Sends the `agent` stored in the device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when a stat tracked by this device is updated.
    # Sends the `agent` stored in the device.
    TrackedStatChangedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is updated.
    # Sends the new `agent` stored in the device.
    AgentUpdatedEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this fails to be updated.
    # Sends the `agent` that attempted to be stored in this device.
    AgentUpdateFailsEvent<public>:listenable(agent) = external {}

    # Signaled when the `agent` tracked by this device is replaced.
    # Sends the new `agent` stored in the device.
    AgentReplacedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Ends the round/game.
    Activate<public>():void = external {}

    # Registers `Agent` as the `agent` being tracked by this device.
    Register<public>(Agent:agent):void = external {}

    # Clears the state of this device.
    Clear<public>():void = external {}

    # Is true when `Agent` is the player being referenced by the device.
    IsReferenced<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns the `agent` currently referenced by the device.
    GetAgent<public>():?agent = external {}

    # Returns the stat value that this device is currently tracking
    GetStatValue<public>():int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | `Activate`したときに届く。登録中の人を渡す。 |
| `TrackedStatChangedEvent` | `listenable(agent)` | 追っている成績が変わったときに届く。登録中の人を渡す。 |
| `AgentUpdatedEvent` | `listenable(agent)` | 人を登録したときに届く。登録した人を渡す。 |
| `AgentUpdateFailsEvent` | `listenable(agent)` | 登録できなかったときに届く。登録しようとした人を渡す。 |
| `AgentReplacedEvent` | `listenable(agent)` | すでに登録があるところへ登録したときに届く。新しい人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Activate` | デバイスを作動させる（digestの説明は「ラウンドやゲームを終える」）。 |
| `Register` | 渡した人を登録する。前の人とは入れ替わる。 |
| `Clear` | 登録を消す。 |
| `IsReferenced` | 渡した人が登録中の人なら成功する。 |
| `GetAgent` | 登録中の人を返す。いなければ`false`。 |
| `GetStatValue` | 追っている成績の値を返す。 |
