# signal_remote_manager_device

> 要約: 信号リモコン（*Signal Remote*）というアイテムのボタンが押されたことを受け取るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
離れた扉を開ける、仕掛けた罠を動かすといった操作を、アイテムを持っている人だけにさせたいときに使います。アイテムなので、拾う・奪い合うという遊びも作れます。持ち物に関係なくキーで起こすなら[input_trigger_device](../input_trigger_device/README.md)です。

## 使い方
信号は2種類あり、*Primary*は`PrimarySignalEvent`、*Secondary*は`SecondarySignalEvent`に届きます。次の例は、1つ目で門を開け閉めし、2つ目で罠を爆発させます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

remote_gate_device := class(creative_device):

    @editable
    RemoteManager:signal_remote_manager_device = signal_remote_manager_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    Trap:explosive_device = explosive_device{}

    var IsGateClosed:logic = true
    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 変数の初めの値に、門の状態を合わせる
        Gate.Enable()
        set Subscriptions = array:
            RemoteManager.PrimarySignalEvent.Subscribe(OnPrimary)
            RemoteManager.SecondarySignalEvent.Subscribe(OnSecondary)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPrimary(Agent:agent):void =
        if (IsGateClosed?):
            Gate.Disable()
            set IsGateClosed = false
        else:
            Gate.Enable()
            set IsGateClosed = true

    OnSecondary(Agent:agent):void =
        Trap.Explode(Agent)
```

どちらのイベントも、渡すのは信号を送った人だけです。`Explode`にその人を渡しているので、罠を爆発させたのが誰かを、爆発の仕掛けの方に伝えられます。爆発した後の罠をもう一度使うには、`Trap.Reset()`で元に戻します。

リモコンにはレアリティがあるので、デバイスの「信号リモコンのティア」（*Signal Remote Tier*、デフォルトは「アンコモン」）と同じ物を渡します。押しても何も起きないときは、渡しているアイテムとこの設定がそろっているかを見ます。一度使うと、次に使えるまでデフォルトで3秒かかります（「クールダウン時間」、*Cooldown Time*）。

## 宣言
```verse
# Used to trigger a custom response to a *Primary* or *Secondary* signal, sent by a *Signal Remote* item.
signal_remote_manager_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a player has triggered the *Primary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    PrimarySignalEvent<public>:listenable(agent) = external {}

    # Signaled when a player has triggered the *Secondary* signal using a *Signal Remote* item.
    # Sends the `agent` that triggered the signal.
    SecondarySignalEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PrimarySignalEvent` | `listenable(agent)` | *Primary*の信号が送られたときに届く。送った人を渡す。 |
| `SecondarySignalEvent` | `listenable(agent)` | *Secondary*の信号が送られたときに届く。送った人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 信号を受け付ける。 |
| `Disable` | 信号を受け付けない。 |

## 関連
- [キー入力を受け取るinput_trigger_device](../input_trigger_device/README.md)
- [リモコンで小道具を呼ぶ課題（learn.gorosuke.net）](https://learn.gorosuke.net/gorosuke-juku/position/call-prop/)
