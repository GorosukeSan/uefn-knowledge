# ai_patrol_path_device

> 要約: [guard_spawner_device](../guard_spawner_device/README.md)が出したガードに歩かせる、見回りの道を作るデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ガードの見回りの道を決めたいときに置きます。1台で1本の道になり、通ってほしい点（節点）は、1台につき128個まで足せます。Verseでは、どのガードに歩かせるかの割り当てと、点に着いたときの反応を書きます。

自分で作ったNPCや足場を点の順に動かすなら、[見回りのサンプル](../../../uefn/06_Samples/PatrolRoute.md)の作り方が合います。

## 使い方
次の例は、出てきたガードをこの道に割り当て、道がふさがって次の点へ行けなくなったら、別の道へ切り替えさせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

patrol_control_device := class(creative_device):

    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    @editable
    PatrolPath:ai_patrol_path_device = ai_patrol_path_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            Spawner.SpawnedEvent.Subscribe(OnGuardSpawned)
            PatrolPath.NextNodeUnreachableEvent.Subscribe(OnBlocked)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGuardSpawned(Guard:agent):void =
        PatrolPath.Assign(Guard)

    # 道がふさがったガードだけ、別の道へ回す
    OnBlocked(Guard:agent):void =
        PatrolPath.GoToNextPatrolGroup(Guard)
```

1本の道の中では、置いた点を順に歩きます。端まで着いた後の動きは「パトロールモード」（*Patrolling Mode*）で決まり、デフォルトは来た道を戻る「往復」（*Back and Forth*）です。

何本かの道を続けて歩かせたいときは、デバイスに同じ「パトロール経路グループ」（*Patrol Path Group*）の番号を付け、道の順番を「パトロール経路の順番」（*Patrol Path Ordering*）で決めます。

イベントが渡す`agent`は、プレイヤーではなく歩いているガードです。そのまま`Assign`や`GoToNextPatrolGroup`に渡せます。

`GoToNextPatrolGroup`で歩くのは、「次のパトロール経路グループ」（*Next Patrol Path Group*）で決めた道です。デフォルトは「グループなし」なので、例を動かすには、切り替え先の道をもう1台で作って番号を付け、その番号をこの設定に入れておきます。

## 宣言
```verse
# Used to create patrolling behavior for guards spawned with the `guard_spawner_device`.
ai_patrol_path_device<public> := class<concrete><final>(creative_device_base):
    # Assign an AI to this patrol path.
    Assign<public>(Patroller:agent):void = external {}

    # Signaled when a guard reaches this device.
    NodeReachedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard cannot reach the next `ai_patrol_path_device`.
    NextNodeUnreachableEvent<public>:listenable(agent) = external {}

    # Signaled when a guard starts moving on the patrol path.
    PatrolPathStartedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard stops moving on the patrol path.
    PatrolPathStoppedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Commands patroller to follow the *Next Patrol Path Group* instead of the default *Patrol Path Group*.
    GoToNextPatrolGroup<public>(Patroller:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `NodeReachedEvent` | `listenable(agent)` | この道の点に着いたガードを渡す。 |
| `NextNodeUnreachableEvent` | `listenable(agent)` | 次の点へ行けなくなったガードを渡す。 |
| `PatrolPathStartedEvent` | `listenable(agent)` | 見回りの道を歩き始めたガードを渡す。 |
| `PatrolPathStoppedEvent` | `listenable(agent)` | 見回りの道を歩くのをやめたガードを渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Assign` | ガードをこの道に割り当てる。 |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `GoToNextPatrolGroup` | ガードを*Next Patrol Path Group*の道へ切り替える。 |
