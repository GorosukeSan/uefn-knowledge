# player_checkpoint_device

> 要約: 倒れたあとに復帰する場所を、人ごとに登録するデバイスです。登録のときに持ち物を空にすることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
アスレチックの区間や、ボス部屋の前のように、最初からやり直させたくない場所に置きます。登録は人ごとなので、同じコースを違う速さで進む人がいても混ざりません。

倒さずにその場で戻したいなら[落下からの復帰](../../../uefn/06_Samples/FallReset.md)、チームごとの出発地点なら[player_spawner_device](../player_spawner_device/README.md)を使います。

## 使い方
`Register(Agent)`を呼ぶと、その人の復帰する場所がこのデバイスになります。次の例は、誰か1人がボスの扉を開けたら、全員の復帰する場所を部屋の前に移します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boss_checkpoint_device := class(creative_device):

    @editable
    BossDoorButton:button_device = button_device{}

    @editable
    Checkpoint:player_checkpoint_device = player_checkpoint_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{BossDoorButton.InteractedWithEvent.Subscribe(OnDoorOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDoorOpened(Opener:agent):void =
        for (Player : GetPlayspace().GetPlayers(), not Checkpoint.IsRegistered[Player]):
            Checkpoint.Register(Player)
```

`IsRegistered`で確かめてから登録しているのは、同じ人を2回`Register`すると、`GetRegisteredAgents`にその人が2回入るからです（v44.00）。登録した人数を配列の長さで数えるなら、この確認が要ります。扉を開けた後に島へ入った人は登録されていないので、途中参加のある島では、入ってきた人にも`Register`を呼びます。

進んだ順番を守らせたい、引き返しても戻さないといったコースの作り方は、[チェックポイントのサンプル](../../../uefn/06_Samples/CheckpointRespawn.md)にまとめています。

### 初めて着いた人にごほうびを渡す
`FirstActivationPerAgentEvent`は、新しい人が作動させるたびに届きます。同じ人の2回目では届かないので、「初めて着いたら1回だけ」の判定に使えます。`FirstActivationEvent`のほうは、全員を通して最初の1回だけです。

## 動きと注意点
- 無効の間の`Register`は無視されます（v44.00）。後から有効にしても登録はされないので、もう一度呼びます。
- 「インベントリをリセット」（*Reset Inventory*）がオンだと、`Register`で持ち物が消えます。武器を持たせる島では、置いたときに確かめておきましょう。

## 宣言
```verse
# Used to set an `agent`'s spawn point when activated. This can also clear the `agent`'s inventory.
player_checkpoint_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device is first activated by any `agent`.
    # Sends the `agent` that activated this device.
    FirstActivationEvent<public>:listenable(agent) = external {}

    # Signaled each time a new `agent` activates this device.
    # Sends the `agent` that activated this device.
    FirstActivationPerAgentEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Registers this checkpoint for `Agent`. This sets the respawn point and can clear `Agent`'s inventory depending on this device's settings. Multiple `agent`s can be registered to this device at one time.
    Register<public>(Agent:agent):void = external {}

    # Returns an array of agents that are currently registered to this checkpoint.
    GetRegisteredAgents<public>()<reads>:[]agent = external {}

    # Succeeds when `Agent` is registered to this checkpoint.
    IsRegistered<public>(Agent:agent)<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FirstActivationEvent` | `listenable(agent)` | 全員を通して最初の1回だけ届く。作動させた人を渡す。 |
| `FirstActivationPerAgentEvent` | `listenable(agent)` | 新しい人が作動させるたびに届く。その人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Register` | その人の復帰する場所をここにする。設定によっては持ち物も消す。 |
| `IsRegistered` | その人が登録されていれば成功する。 |
| `GetRegisteredAgents` | 登録されている人の配列を返す。 |
| `Enable` | 登録を受け付ける。 |
| `Disable` | 登録を受け付けない。 |

## 関連
- [触れた所から復帰する（チェックポイント）](../../../uefn/06_Samples/CheckpointRespawn.md)
- [続きの場所から再開する（learn.gorosuke.net）](https://learn.gorosuke.net/save-data/player/restore/)
