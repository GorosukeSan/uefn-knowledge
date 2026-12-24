# player_counter_device

> 要約: 島や範囲の中にいるプレイヤーを数え、目標の人数と合っているかを知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「4人そろったら開く扉」「全員が部屋に入ったら開始」のように、誰が来たかではなく何人いるかで進めたいときに使います。今の人数と必要な人数は、情報パネルでそのまま島の中に出せます。

1人が入っただけで反応してよいなら、[volume_device](../volume_device/README.md)の`AgentEntersEvent`で足ります。チームの陣取りには[capture_area_device](../capture_area_device/README.md)があります。

## 使い方
人数が目標と合うと`CountSucceedsEvent`、合わないと`CountFailsEvent`が届きます。次の例は、必要な人数がそろっている間だけ通れる門です。

置いたままでは、島にいる人を範囲に関係なく数え、目標とちょうど同じ人数のときだけ合ったことになります。この例では、エディタの「ゾーンを使用」（*Use Zone*）をオンにして範囲を決め、「プレイヤー数を比較する」（*Compare Player Count*）を「以上」（*Equal or More*）にしておきます。「同値」（*Equal To*）のままだと、4人の門に5人目が来たときに閉まります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

group_gate_device := class(creative_device):

    @editable
    Counter:player_counter_device = player_counter_device{}

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    RequiredCount:int = 4

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Counter.SetTargetCount(RequiredCount)
        Counter.ShowInfoPanel()
        set Subscriptions = array:
            Counter.CountSucceedsEvent.Subscribe(OpenGate)
            Counter.CountFailsEvent.Subscribe(CloseGate)
        # 始まった時点の人数でも、どちらかの関数を呼ばせる
        Counter.CompareToTarget()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OpenGate():void =
        Gate.Disable()

    CloseGate():void =
        Gate.Enable()
```

イベントを受けるだけでは、始まった時点の状態に門が合いません。サブスクライブしたあとに`CompareToTarget`を1回呼ぶと、その場で比べてどちらかのイベントが届くので、最初の状態も同じ関数でそろいます。

そのあとは、数えている人が増えたり減ったりするたびに比べます（デフォルトの設定）。目標は、`SetTargetCount`のほか`IncrementTargetCount`と`DecrementTargetCount`でも変えられ、変えるとすぐに比べ直します。ただし、`SetTargetCount`の後にイベントが届くのは、成功と失敗が入れ替わったときだけです（v44.10）。同じ結果をもう一度受け取りたいときは、`CompareToTarget`を呼びます。

### 数えている人に何かをする
`GetCountedAgents`で配列を受け取って`for`で回すのが、いちばん単純です。エディタでつないだデバイスへ1人ずつ信号を送りたいときは、`TransmitForAllCounted`を呼ぶと、数えている人の数だけ`CountedEvent`が出ます（[イベントのつなぎ方](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)）。

### 数える人を自分で決める
範囲ではなく「受付を済ませた人」を数えたい場合は、`Register`で登録し、エディタの「登録されたプレイヤーをカウントする」（*Count Registered Players*）を「共通集合」（*Intersection*）にします。デバイスの条件に合う人のうち、登録した人だけを数える設定です。デフォルトの「和集合」（*Union*）では、登録していない人も条件に合えば数に入ります。

`Register`で数が増えても、`CountedEvent`は届きませんでした（v44.00）。登録した人への処理は、`Register`を呼んだ所に続けて書きます。`Unregister`のほうは`RemovedEvent`が届きます。

### チームの変更を拾う
数える対象をチームで絞ると、別のチームへ移った人の`RemovedEvent`が届きます。どこでチームが変わったかを問わずに拾えるので、チームごとに1台置いて監視に使えます（[設定のしかた](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)の4）。

## 動きと注意点
- `Reset`が戻すのは目標の人数だけです。数えている人は消えないので、空にしたいときは`UnregisterAll`を呼びます。
- 無効の間に`Register`しても数に入りませんでした（v44.00）。`Enable`してから登録します。
- 同じ人を2回`Register`しても、数は1のままでした（v44.00）。
- 目標が0のときに`DecrementTargetCount`を呼んでも、0より下がりませんでした（v44.00）。

## 宣言
```verse
# Used to track and react to how many players are in a particular area, and optionally display that information in game.
player_counter_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the player count matches *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountSucceedsEvent<public>:listenable(tuple()) = external {}

    # Signaled when the player count does not match *Target Player Count*. The frequency of evaluation against *Target Player Count* can be controlled through the device settings.
    CountFailsEvent<public>:listenable(tuple()) = external {}

    # Signaled when a valid player enters the zone and is counted. The frequency of evaluation against the *Target Player Count* can be controlled through the device settings.
    # Sends the `agent` that is now being counted.
    CountedEvent<public>:listenable(agent) = external {}

    # Signaled when a player is no longer counted by this device, such as when they leave the zone, leave the game, or are assigned to a different `team` or class.
    # Sends the `agent` that is no longer being counted.
    RemovedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets *Target Player Count* to the default value defined in the device settings. If *Target Player Count* was previously incremented or decremented, this reset immediately triggers a new comparison.
    (/Fortnite.com/Devices/player_counter_device:)Reset<public>():void = external {}

    # Increments *Target Player Count* by `1`. Immediately triggers a new comparison.
    IncrementTargetCount<public>():void = external {}

    # Decrements *Target Player Count* by `1`. Immediately triggers a new comparison.
    DecrementTargetCount<public>():void = external {}

    # Triggers an evaluation of the current count vs *Target Player Count*, signaling `CountSucceedsEvent` or `CountFailsEvent` based on the evaluation result.
    CompareToTarget<public>():void = external {}

    # Triggers `CountedEvent` for all `agent`s currently being counted.
    TransmitForAllCounted<public>():void = external {}

    # Adds the player to the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Register<public>(Agent:agent):void = external {}

    # Removes the player from the registered player list.
    # *Track Registered Players* determines how registered players are counted.
    Unregister<public>(Agent:agent):void = external {}

    # Clears all players from the list of registered players.
    # *Track Registered Players* determines how registered players are counted.
    UnregisterAll<public>():void = external {}

    # Show this device in the world as an info panel showing Current + Required player counts.
    ShowInfoPanel<public>():void = external {}

    # Hide this device info panel from the world.
    HideInfoPanel<public>():void = external {}

    # Returns whether this device is represented in the world as an info panel showing Current + Required player counts.
    IsShowingInfoPanel<public>()<transacts><decides>:void = external {}

    # Sets the number of players required for this counter to succeed. Immediately triggers a new comparison.
    SetTargetCount<public>(Count:int):void = external {}

    # Returns the number of players required for this counter to succeed.
    GetTargetCount<public>()<transacts>:int = external {}

    # Returns the number of players currently counted by this device
    GetCount<public>()<transacts>:int = external {}

    # Is true if the device is currently succeeding in its comparison.
    IsPassingTest<public>()<transacts><decides>:void = external {}

    # Is true if `Agent` is currently counted by this device.
    IsCounted<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently counted by the device.
    GetCountedAgents<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CountSucceedsEvent` | `listenable(tuple())` | 比べた結果、人数が目標の条件を満たしていたときに届く。 |
| `CountFailsEvent` | `listenable(tuple())` | 比べた結果、人数が目標の条件を満たしていなかったときに届く。 |
| `CountedEvent` | `listenable(agent)` | 範囲に入って数えられたときに届く。その人を渡す。 |
| `RemovedEvent` | `listenable(agent)` | 範囲を出る、抜ける、チームやクラスが変わるなどで、数えられなくなったときに届く。その人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 数え始める。 |
| `Disable` | 数えるのを止める。 |
| `GetCount` | 今数えている人数を返す。 |
| `GetCountedAgents` | 数えている人の配列を返す。 |
| `IsCounted` | その人を数えていれば成功する。 |
| `SetTargetCount` | 目標の人数を設定し、すぐに比べる。 |
| `GetTargetCount` | 目標の人数を返す。 |
| `IncrementTargetCount` | 目標を1増やし、すぐに比べる。 |
| `DecrementTargetCount` | 目標を1減らし、すぐに比べる。 |
| `Reset` | 目標を、エディタで決めた人数に戻す。増減させた後なら、すぐに比べ直す。 |
| `CompareToTarget` | 今の人数を目標と比べて、結果のイベントを出す。 |
| `IsPassingTest` | 今の人数が目標の条件を満たしていれば成功する。 |
| `TransmitForAllCounted` | 数えている人の数だけ`CountedEvent`を出す。 |
| `Register` | 登録プレイヤーの一覧に加える。 |
| `Unregister` | 登録プレイヤーの一覧から外す。 |
| `UnregisterAll` | 登録プレイヤーの一覧を空にする。 |
| `ShowInfoPanel` | 今の人数と必要な人数のパネルを出す。 |
| `HideInfoPanel` | パネルを隠す。 |
| `IsShowingInfoPanel` | パネルを出していれば成功する。 |

## 関連
- [デバイス同士のイベントのつなぎ方](../../../uefn/04_Gameplay_Platform/DeviceEventBindingPatterns.md)
- [チームを使った区画の分け方](../../../uefn/04_Gameplay_Platform/TeamsAsIsolationZones.md)
