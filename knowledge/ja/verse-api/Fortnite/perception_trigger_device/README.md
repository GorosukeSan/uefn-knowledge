# perception_trigger_device

> 要約: 視線で作動するトリガーです。「プレイヤーがデバイスを見た」と「デバイスからプレイヤーが見えた」を、別々に受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
監視カメラや、見つめると反応する像のように、触れずに起こる仕掛けに使います。床を踏ませるなら[trigger_device](../trigger_device/README.md)、範囲に入ったことで判定するなら[volume_device](../volume_device/README.md)です。

向きが2つあるので、先にどちらが欲しいかを決めます。

| 起きてほしいこと | イベント | 今の状態を調べる関数 |
| --- | --- | --- |
| プレイヤーがデバイスを見ている | `AgentLooksAtDeviceEvent` | `IsLookingAtDevice[]` |
| デバイスからプレイヤーが見える | `DeviceSeesAgentEvent` | `IsPerceived[]` |

## 使い方
次の例は、2秒見つめ続けると秘密の扉が開く像です。途中で目をそらすと、最初からやり直しになります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

staring_statue_device := class(creative_device):

    @editable
    Statue:perception_trigger_device = perception_trigger_device{}

    # 開けると通れるようになる壁
    @editable
    SecretDoor:barrier_device = barrier_device{}

    @editable
    StareSeconds:float = 2.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Statue.AgentLooksAtDeviceEvent.Subscribe(OnLooked)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnLooked(Agent:agent):void =
        spawn{CountStare(Agent)}

    CountStare(Agent:agent)<suspends>:void =
        race:
            WaitUntilLooksAway(Agent)
            block:
                Sleep(StareSeconds)
                SecretDoor.Disable()

    WaitUntilLooksAway(Agent:agent)<suspends>:void =
        loop:
            Other := Statue.AgentLooksAwayFromDeviceEvent.Await()
            if (Other = Agent):
                break
```

見始めたときに、`race`で「目をそらした」と「時間がたった」を並べて待ちます。先に目をそらすと、扉を開ける方の枝は途中で止まります。

2秒待ってから`IsLookingAtDevice[]`で調べる書き方もありますが、その場合は「一度目をそらして、2秒後にまた見ていた」人も通ってしまいます。

処理を`spawn`で人ごとに分けているので、何人かが同時に見つめても、それぞれの2秒を数えられます。

## 動きと注意点
- 作動の回数や待ち時間の設定は、親の[trigger_base_device](../trigger_base_device/README.md)にあります。
- 今の状態を調べる4つの関数は、digestのコメントが間違っています。「このデバイスで決めたクラス」「このチェックポイントに登録」とありますが、クラスにもチェックポイントにも関係ありません。働きは、下の関数の表のとおりです。

## 宣言
```verse
# Specialized `trigger_base_device` that will fire output events based on line of sight between `agent`s and the device.
perception_trigger_device<public> := class<concrete><final>(trigger_base_device):
    # Signaled when an `agent` has direct line of sight to this device.
    # Sends the `agent` that has seen this device.
    AgentLooksAtDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` has lost direct line of sight to this device.
    # Sends the `agent` that has lost sight of this device.
    AgentLooksAwayFromDeviceEvent<public>:listenable(agent) = external {}

    # Signaled when this device has direct line of sight to an `agent`.
    # Sends the `agent` seen by this device.
    DeviceSeesAgentEvent<public>:listenable(agent) = external {}

    # Signaled when this device loses direct line of sight to an `agent`.
    # Sends the `agent` this device has lost sight of.
    DeviceLosesSightOfAgentEvent<public>:listenable(agent) = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetPerceivedAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsPerceived<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently of the class defined by this device.
    GetLookingAtDeviceAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsLookingAtDevice<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentLooksAtDeviceEvent` | `listenable(agent)` | このデバイスを見始めた人を渡す。 |
| `AgentLooksAwayFromDeviceEvent` | `listenable(agent)` | このデバイスから目をそらした人を渡す。 |
| `DeviceSeesAgentEvent` | `listenable(agent)` | デバイスから見えるようになった人を渡す。 |
| `DeviceLosesSightOfAgentEvent` | `listenable(agent)` | デバイスから見えなくなった人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetPerceivedAgents` | 今デバイスから見えている人を配列で返す。 |
| `IsPerceived` | その人が今デバイスから見えていれば成功する。 |
| `GetLookingAtDeviceAgents` | 今デバイスを見ている人を配列で返す。 |
| `IsLookingAtDevice` | その人が今デバイスを見ていれば成功する。 |
