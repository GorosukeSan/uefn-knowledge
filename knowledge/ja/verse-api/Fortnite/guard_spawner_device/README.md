# guard_spawner_device

> 要約: 見回りをして、見つけた相手を襲うガードを出すデバイスです。体力や見える距離、雇えるかどうかもVerseから変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
警備中の敵や、プレイヤーが雇って連れ歩く味方を、手早く用意したいときに使います。巡回、発見、射撃はガードが自分でするので、Verseに書くのは「いつ出すか」と「倒されたらどうするか」だけです。

見た目や振る舞いを自分で作ったNPCを出すなら、[npc_spawner_device](../npc_spawner_device/README.md)を使います。イノシシやオオカミのような動物は[wildlife_spawner_device](../wildlife_spawner_device/README.md)です。

## 使い方
侵入者がトリガーを踏むと、持ち場にガードが1体出て、その人を追いかける例です。倒した人には報酬を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guard_alarm_device := class(creative_device):

    @editable
    AlarmTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:guard_spawner_device = guard_spawner_device{}

    # ガードを出す位置の目印
    @editable
    GuardPost:creative_prop = creative_prop{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Spawner.EliminatedEvent.Subscribe(OnGuardEliminated)}

        # 設定は、これから出すガードにだけ効く
        set Spawner.MaxHealth = 200.0
        set Spawner.InitialHealth = 200.0

        loop:
            MaybeIntruder := AlarmTrigger.TriggeredEvent.Await()
            if (Intruder := MaybeIntruder?, Spawner.GetAgents().Length = 0):
                MaybeGuard := Spawner.SpawnAt(GuardPost.GetGlobalTransform().Translation)
                if (MaybeGuard?):
                    Spawner.ForceAttackTarget(Intruder, ?ForgetTime := 20.0)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnGuardEliminated(Result:device_ai_interaction_result):void =
        # 人以外に倒されたときは Source が空
        if (Player := Result.Source?):
            RewardGranter.GrantItem(Player)
```

動かす前に、詳細パネルで2つの設定を変えます。「タイマーでスポーン」（*Spawn on Timer*）はオフにします。オンのままだと、トリガーを踏む前からガードが出て、例の条件に合わなくなります。倒されるたびに何度でも出したいので、「無限スポーンを許可」（*Allow Infinite Spawn*）はオンにします。

`SpawnAt`は読み込みを待ってから、出したガードを`?agent`で返します。出した数がデバイスの上限に達しているときは`false`です。出たことを確かめてから`ForceAttackTarget`を呼ぶと、まだ気づいていない相手でも襲わせられます。`?ForgetTime`（0〜600秒）と`?ForgetDistance`（0〜100000cm）は、見失った相手をあきらめるまでの時間と距離です。どちらも省くと最大の値になるので、逃げ切れるゲームにしたいなら短くしておきます。

体力などの設定は、次に出るガードから効きます。例のように、必ず出す前に書き換えてください。置いたままの値は、体力100、シールド0、`PatrolRange`が1000、`VisibilityRange`が4000でした（v44.00）。

### 味方として雇わせる
`SetGuardsHireable`で雇えるようにしてから、`Hire(Agent)`を呼びます。

```verse
# 出ているガードを、Agent のチームの味方にする
Spawner.SetGuardsHireable()
Spawner.Hire(Agent)
```

雇われたことは`HiredEvent`で分かります。`CanBeHired`は判定に使えません。v44.00では、`SetGuardsHireable`を呼んだ後も`false`のままなのに、`Hire`は成功しました。

解雇するには、全員なら`DismissAllHiredGuards`、1人が雇った分だけなら`DismissAgentHiredGuards`を呼びます。解雇してもガードはその場に残り、`GetAgents`の数も減りませんでした（v44.00）。解雇と同時に消したいなら、ガードを出す前に`DespawnOnDismissal`を`true`にしておきます。

## 動きと注意点
- **引数なしの`Spawn`は、上限で止まりません。** `GetSpawnLimit`が1のデバイスで3回呼ぶと、ガードは3体になりました（v44.00）。数を守りたいときは、`GetAgents().Length`を見てから呼びます。
- 無効の間に`Spawn`を呼んでも、ガードは出ません。`Enable`するとガードが出始めるので、続けて`Spawn`を呼ぶと2体になりました（v44.00）。1体だけ欲しい所で、両方を呼ばないようにします。
- `Reset`が戻すのは出した数の数えだけで、今いるガードは残ります。片付けるのは`Despawn`です。`Despawn(Agent)`は、渡した人が倒したことになります。
- `EliminatedEvent`と`DamagedEvent`の`Source`は攻撃した側、`Target`はガードです。落下などで倒れたときは`Source`が空なので、`?`で取り出してから使います。`AlertedEvent`は逆に、`Source`が気づいたガードです。
- 距離の単位はcmです。巡回の範囲`PatrolRange`は200〜25000、気づく距離`VisibilityRange`は0〜25000の範囲に収められます。

## 宣言
```verse
# Used to spawn guards that can patrol and attack other `agent`s.
# Changing properties will only affect newly spawned guards.
guard_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Whether the guard can receive damage.
    var Invincible<public>:logic = external {}

    # Determines the starting health of the guard.
    # This value is clamped between 1 and 10000.
    var InitialHealth<public>:float = external {}

    # The health value of the guard.
    # This value is clamped between 1 and 10000.
    var MaxHealth<public>:float = external {}

    # Determines the starting shield of the guard.
    # This value is clamped between 1 and 10000.
    var InitialShield<public>:float = external {}

    # Determines the maximum shield value of the guard.
    # This value is clamped between 1 and 10000.
    var MaxShield<public>:float = external {}

    # Distance in centimeters from its spawn position from which the guard will peacefully roam.
    # This value is clamped between 200.0 and 25000.0.
    var PatrolRange<public>:float = external {}

    # Determines the range, in centimeters, from which the guard will respond.
    # This value is clamped between 0.0 and 25000.0.
    var VisibilityRange<public>:float = external {}

    # Determines how the guard uses its `VisibilityRange` as defined by `guard_spawner_visibility_range_restriction`.
    var Accuracy<public>:guard_spawner_accuracy = external {}

    # If true, displays the guard's health to players.
    var ShowHealthBar<public>:logic = external {}

    # Determines if the guard displays its alertness level over its head.
    var DisplayAlertness<public>:logic = external {}

    # Determines how the guard uses its `VisibilityRange` as defined by `guard_spawner_visibility_range_restriction`.
    var VisibilityRangeRestriction<public>:guard_spawner_visibility_range_restriction = external {}

    # If true, agents can hire the guard.
    var CanBeHired<public>:logic = external {}

    # Determines if the guard is healed when it is hired.
    var RestoreHealthAndShieldOnHire<public>:logic = external {}

    # Determines if the guard despawns when it is dismissed.
    var DespawnOnDismissal<public>:logic = external {}

    # Determines if the guard obeys ping commands from its hired player.
    var ObeyCommands<public>:logic = external {}

    # Signaled when a guard is spawned.
    # Sends the `agent` guard who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when a guard has identified an opponent.
    # `Source` is the guard who is aware.
    # `Target` is the agent who alerted the guard.
    AlertedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard has lost track of a target.
    # `Source` is the guard that lost track of a target.
    # `Target` is the `agent` no longer targeted by the guard.
    TargetLostEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard becomes suspicious.
    # Sends the `agent` guard who is suspicious.
    SuspiciousEvent<public>:listenable(agent) = external {}

    # Signaled when a guard becomes unaware.
    # Sends the `agent` guard who is unaware.
    UnawareEvent<public>:listenable(agent) = external {}

    # Signaled when guard is damaged.
    # `Source` is the `agent` that damaged the guard. If the guard was damaged by a non-agent then `false` is returned.
    # `Target` is the guard that was damaged.
    DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is eliminated.
    # `Source` is the `agent` that eliminated the guard. If the guard was eliminated by a non-agent then `Source` is 'false'.
    # `Target` is the guard that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard eliminates an agent.
    # `Source` is the guard that eliminated the agent.
    # `Target` is the agent that was eliminated.
    EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is hired by a player.
    # `Source` is the `agent` who hired the guard.
    # `Target` is the guard that was hired.
    HiredEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a guard is dismissed by a player.
    # `Source` is the `agent` who dismissed the guard.
    # `Target` is the guard that was dismissed.
    DismissedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device. Guards will start to spawn.
    Enable<public>():void = external {}

    # Disables this device. Guards will despawn if *Despawn Guards When Disabled* is set.
    Disable<public>():void = external {}

    # Resets the spawn count allowing spawning of a new batch of guards.
    (/Fortnite.com/Devices/guard_spawner_device:)Reset<public>():void = external {}

    # Tries to spawn a guard.
    Spawn<public>():void = external {}

    # Tries to spawn a guard. If *Auto Hire When Spawned* is set to *Triggering Player* the guard will be hired by `Instigator`.
    Spawn<public>(Instigator:agent):void = external {}

    # Despawns guards.
    Despawn<public>():void = external {}

    # Despawns guards. `Instigator` will be considered as the eliminator of those guards.
    Despawn<public>(Instigator:agent):void = external {}

    # Hires guards to `Instigator`'s team.
    Hire<public>(Instigator:agent):void = external {}

    # Dismisses all hired guards.
    DismissAllHiredGuards<public>():void = external {}

    # Dismisses all hired guards that were recruited by `Instigator`.
    DismissAgentHiredGuards<public>(Instigator:agent):void = external {}

    # Forces guards to attack `Target`, bypassing perception checks.
    # 'ForgetTime' ranges from 0.0 to 600.0 (in seconds, default is 600.0), it is the time after which the target will be ignored if not found.
    # 'ForgetDistance' ranges from 0.0 to 100000.0 (in centimeters, default is 100000.0), it is the distance at which the target will be ignored if not found.
    ForceAttackTarget<public>(Target:agent, ?ForgetTime:float = external {}, ?ForgetDistance:float = external {}):void = external {}

    # Allows guards to be hired.
    SetGuardsHireable<public>():void = external {}

    # Prevents guards from being hired.
    SetGuardsNotHireable<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}

    # Sets the name of the guard in the hire the guard conversation and elimination feed.
    SetName<public>(InText:message):void = external {}

    # Gets the name of the guard in the hire the guard conversation and elimination feed.
    GetName<public>():string = external {}

    # Spawn a guard at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Invincible` | `var logic` | 無敵にするかどうか。`true`なら、ダメージを受けない。 |
| `InitialHealth` | `var float` | 出たときの体力（1〜10000）。 |
| `MaxHealth` | `var float` | 体力の最大値（1〜10000）。 |
| `InitialShield` | `var float` | 出たときのシールド（1〜10000）。 |
| `MaxShield` | `var float` | シールドの最大値（1〜10000）。 |
| `PatrolRange` | `var float` | 戦っていないときに、出た位置から歩き回る距離（cm、200.0〜25000.0）。 |
| `VisibilityRange` | `var float` | 相手に気づく距離（cm、0.0〜25000.0）。 |
| `Accuracy` | `var guard_spawner_accuracy` | ガードの射撃の正確さ。`Low`・`Moderate`・`High`・`VeryHigh`から選ぶ（[guard_spawner_accuracy](../guard_spawner_accuracy/README.md)）。 |
| `ShowHealthBar` | `var logic` | `true`なら、ガードの体力をプレイヤーに表示する。 |
| `DisplayAlertness` | `var logic` | 頭の上に警戒の度合いを表示するかどうか。 |
| `VisibilityRangeRestriction` | `var guard_spawner_visibility_range_restriction` | `VisibilityRange`を、標的がいない間だけ使うか、常に使うか（[guard_spawner_visibility_range_restriction](../guard_spawner_visibility_range_restriction/README.md)）。 |
| `CanBeHired` | `var logic` | `true`なら雇える。`SetGuardsHireable`を呼んでも、この値は変わらなかった（v44.00）。 |
| `RestoreHealthAndShieldOnHire` | `var logic` | 雇われたときに、体力とシールドを回復するかどうか。 |
| `DespawnOnDismissal` | `var logic` | 解雇されたときに、ガードを消すかどうか。 |
| `ObeyCommands` | `var logic` | 雇った人がピンで出した指示に従うかどうか。 |
| `SpawnedEvent` | `listenable(agent)` | ガードが出たときに届く。出たガードを渡す。 |
| `AlertedEvent` | `listenable(device_ai_interaction_result)` | ガードが敵に気づいたときに届く。`Source`は気づいたガード、`Target`は見つかった相手。 |
| `TargetLostEvent` | `listenable(device_ai_interaction_result)` | ガードが相手を見失ったときに届く。`Source`は見失ったガード、`Target`は狙われていた相手。 |
| `SuspiciousEvent` | `listenable(agent)` | ガードが怪しみ始めたときに届く。怪しんでいるガードを渡す。 |
| `UnawareEvent` | `listenable(agent)` | ガードが何にも気づいていない状態になったときに届く。そのガードを渡す。 |
| `DamagedEvent` | `listenable(device_ai_interaction_result)` | ガードがダメージを受けたときに届く。`Source`は与えた人（人でなければ`false`）、`Target`は受けたガード。 |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | ガードが倒されたときに届く。`Source`は倒した人（人でなければ`false`）、`Target`は倒されたガード。 |
| `EliminatingEvent` | `listenable(device_ai_interaction_result)` | ガードが誰かを倒したときに届く。`Source`は倒したガード、`Target`は倒された相手。 |
| `HiredEvent` | `listenable(device_ai_interaction_result)` | ガードが雇われたときに届く。`Source`は雇った人、`Target`は雇われたガード。 |
| `DismissedEvent` | `listenable(device_ai_interaction_result)` | ガードが解雇されたときに届く。`Source`は解雇した人、`Target`は解雇されたガード。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。ガードが出始める。 |
| `Disable` | 無効にする。*Despawn Guards When Disabled*がオンなら、出ているガードも消える。 |
| `Reset` | 出した数の数えを戻し、また出せるようにする。 |
| `Spawn` | デバイスの場所にガードを出す。`Instigator`を渡すと、*Auto Hire When Spawned*が*Triggering Player*のとき、その人に雇われた状態で出る。 |
| `Despawn` | 出ているガードを消す。`Instigator`を渡すと、その人が倒したことになる。 |
| `Hire` | 出ているガードを、渡した人のチームに雇わせる。 |
| `DismissAllHiredGuards` | 雇われているガードをすべて解雇する。 |
| `DismissAgentHiredGuards` | 渡した人が雇ったガードを、すべて解雇する。 |
| `ForceAttackTarget` | 気づいているかに関係なく、`Target`を襲わせる。`?ForgetTime`は秒、`?ForgetDistance`はcm。 |
| `SetGuardsHireable` | ガードを雇えるようにする。 |
| `SetGuardsNotHireable` | ガードを雇えないようにする。 |
| `GetSpawnLimit` | デバイスに設定した出現数の上限を返す。 |
| `GetAgents` | このデバイスが出したガードのうち、今いるものを返す。 |
| `SetName` | 雇うときの会話と、撃破の通知に出る名前を設定する。 |
| `GetName` | 設定した名前を`string`で返す。 |
| `SpawnAt` | 位置と向きを決めてガードを出し、読み込みを待って返す。出せなければ`false`。`?Rotation`を省くとデバイスの向きになる。 |

## 関連
- [NPCスポナーとNPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [ウェーブで敵を出す](../../../uefn/06_Samples/WaveSpawner.md)
