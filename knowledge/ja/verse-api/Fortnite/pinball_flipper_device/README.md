# pinball_flipper_device

> 要約: 触れた人を打ち出す、回転する板です。ダメージや得点も付けられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
デフォルトでは、正面に触れた人が作動させます。板が反時計回りに回り、触れた人を少し上向きに弾き飛ばします。その場で弾くだけの丸い障害物なら[pinball_bumper_device](../pinball_bumper_device/README.md)を使います。

## 使い方
次の例は、離れた場所のボタンでフリッパーを動かし、上に乗った仲間を打ち出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

remote_flipper_device := class(creative_device):

    @editable
    LaunchButton:button_device = button_device{}

    @editable
    Flipper:pinball_flipper_device = pinball_flipper_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{LaunchButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        Flipper.Activate(Agent)
```

デフォルトでは、人が触れたときやダメージを受けたときも板が動きます。ボタンだけで動かすこの例では、「接近で起動」（*Trigger on Proximity*）と「ダメージで起動」（*Trigger on Damage*）を「いいえ」にします。そうしないと、上に乗った仲間が自分で作動させてしまいます。

`Activate(Agent)`には、作動させた人を渡します。`ActivatedEvent`が渡すのも作動させた人なので、このボタンの使い方では、打ち出された人ではなくボタンを押した人が届くことになります。飛ばされた側を知りたいなら、板の上に[volume_device](../volume_device/README.md)を重ねて調べます。

## 宣言
```verse
# Used to move, damage, and give scores to players that interact with it. By default, it is activated by any player touching its front face, which rotates it counterclockwise and knocks those players away from it and slightly upward.
pinball_flipper_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is activated by an `agent`.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Causes `Agent` to activate this device.
    Activate<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | 作動させた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Activate` | 渡した人が作動させたことにして動かす。 |
