# automated_turret_device

> 要約: 近づいた相手を見つけて撃つ、据え置きの自動タレットです。体力を持っていて、壊すことも、直すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
通路の見張りや拠点の守りに使います。歩き回って追いかけてくる敵が欲しいなら[guard_spawner_device](../guard_spawner_device/README.md)の方が合います。

## 使い方
端末を操作した人のチームにタレットが寝返り、減っていた体力も満タンになります。壊した人には報酬を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

turret_hack_device := class(creative_device):

    # Possible Targets は Everyone 以外にしておく
    @editable
    Turret:automated_turret_device = automated_turret_device{}

    @editable
    Terminal:button_device = button_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Turret.SetActivationRange(30.0)
        Turret.SetTargetRange(25.0)
        set Subscriptions = array:
            Terminal.InteractedWithEvent.Subscribe(OnHacked)
            Turret.DestroyedEvent.Subscribe(OnDestroyed)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnHacked(Agent:agent):void =
        Turret.SetTeam(Agent)
        Turret.SetHealth(Turret.GetMaxHealth())

    # 人以外に壊されたときは空
    OnDestroyed(MaybeAgent:?agent):void =
        if (Attacker := MaybeAgent?):
            RewardGranter.GrantItem(Attacker)
```

`SetTeam(Agent)`は、渡した人と同じチームのタレットにします。だれを撃つかをチームで決めるので、詳細パネルの「可能なターゲット」（*Possible Targets*）がデフォルトの「全員」のままだと効きません。

作動は2段階です。`SetActivationRange`の範囲に人が入ると動き出して`ActivatedEvent`が届き、`SetTargetRange`の範囲で標的を探します。どちらもメートルで、2〜100に収められます。`SetTargetRange`は、2より小さくすると狙うのをやめます。

### 標的を指定する
`SetTarget(Agent)`で、特定の人を狙わせられます。ただし効くのは、その人が作動範囲にいて、タレットから直接見えていて、「可能なターゲット」に合うチームで、ダウンしていないときだけです。v44.00で遠くにいる人を渡したときは、エラーも出ず、`GetTarget`も空のままでした。狙えたかどうかは、`TargetFoundEvent`か`GetTarget`で確かめます。

標的を外すのは`ClearTarget`です。相手がまだ範囲にいると、すぐに狙い直すことが多いので、撃つのをやめさせたいなら`Disable`や`SetTargetRange(0.0)`と組み合わせます。

## 動きと注意点
- 体力の元の値は2000でした（v44.00）。`SetHealth`で最大より大きい数を入れても、最大で止まります。
- **`SetMaxHealth`は、今の体力も同じ割合で変えます。** 半分に減ったタレットの最大を2倍にすると、今の体力も1000から2000になりました（v44.00）。最大だけを増やしたいときは、先に`GetHealth`で読んでおいて、後で`SetHealth`で戻します。
- `HealedEvent`は、満タンのときに`Heal`を呼んでも、量が0で届きました（v44.00）。直した回数を数えるなら、`healing_result`の`Amount`が0より大きいときだけにします。`Amount`に入るのは渡した量ではなく、実際に回復した量です。
- `ActivatedEvent`・`DamagedEvent`・`DestroyedEvent`は`?agent`を渡します。人以外がきっかけのときは空です。

## 宣言
```verse
# Used to create a customizable turret that can search for nearby targets.
automated_turret_device<public> := class<concrete><final>(creative_device_base, healthful, healable):
    GetHealth<override>()<transacts>:float = external {}

    SetHealth<override>(Health:float)<transacts>:void = external {}

    GetMaxHealth<override>()<transacts>:float = external {}

    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    Heal<override>(Amount:float):void = external {}

    Heal<override>(Args:healing_args):void = external {}

    HealedEvent<override>():listenable(healing_result) = external {}

    # Triggers when someone enters the activation radius while nobody else is there.
    # Sends the activating `agent`. If the activator is a non-agent then `false` is returned.
    ActivatedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is damaged.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DamagedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is destroyed.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DestroyedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret finds a target.
    # Sends the `agent` that was found.
    TargetFoundEvent<public>:listenable(agent) = external {}

    # Triggers when the turret loses a target.
    # Sends the `agent` that was lost.
    TargetLostEvent<public>:listenable(agent) = external {}

    # Enables the turret to rotate, target, and track.
    Enable<public>():void = external {}

    # Disables the turret, causing it to close and ignore its activation radius.
    Disable<public>():void = external {}

    # Set the turret to the Default Team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseDefaultTeam<public>():void = external {}

    # Set the turret to the Wildlife & Creatures team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseTeamWildlifeAndCreatures<public>():void = external {}

    # Set the turret to the same team as the supplied `Agent`.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    (/Fortnite.com/Devices/automated_turret_device:)SetTeam<public>(Agent:agent):void = external {}

    # Returns the `agent` currently targeted by the device.
    GetTarget<public>():?agent = external {}

    # Set the supplied `Agent` as the turret's target.
    #  * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret,
    # is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
    SetTarget<public>(Agent:agent):void = external {}

    # Clears the turret's current target and returns the turret to searching for targets.
    #  * If the current target is still in range, it'll likely be the best target, and will be reacquired.
    #  * Combine with disabled targeting for best results.
    ClearTarget<public>():void = external {}

    # Sets the amount of damage the turret will do per shot to targets to `Damage`.
    SetDamage<public>(Damage:float):void = external {}

    # Sets the range in meters at which the turret will activate to `Range`.
    # This is clamped between `2.0` and `100.0` meters.
    SetActivationRange<public>(Range:float):void = external {}

    # Sets the range in meters at which the turret will target to `Range`.
    # This is clamped between `2.0` and `100.0` meters. Setting it lower than 2m will disable Targeting.
    SetTargetRange<public>(Range:float):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(?agent)` | ほかに誰もいない作動範囲に、人が入ったときに届く。 |
| `DamagedEvent` | `listenable(?agent)` | ダメージを受けたときに届く。与えた人を渡し、人でなければ`false`。 |
| `DestroyedEvent` | `listenable(?agent)` | 壊されたときに届く。壊した人を渡し、人でなければ`false`。 |
| `TargetFoundEvent` | `listenable(agent)` | 標的を見つけたときに届く。見つけた相手を渡す。 |
| `TargetLostEvent` | `listenable(agent)` | 標的を見失ったときに届く。見失った相手を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetHealth` | 今の体力を返す。 |
| `SetHealth` | 体力を設定する。最大体力で止まる。 |
| `GetMaxHealth` | 最大体力を返す。 |
| `SetMaxHealth` | 最大体力を設定する。今の体力も同じ割合で変わる。 |
| `Heal` | 体力を回復する。量か[healing_args](../healing_args/README.md)を渡す。 |
| `HealedEvent` | 回復を知らせるイベントを返す（`HealedEvent()`と括弧を付ける）。[healing_result](../healing_result/README.md)が届く。 |
| `Enable` | 動かす。回転・探索・追尾をする。 |
| `Disable` | 止める。閉じて、近づいても反応しない。 |
| `UseDefaultTeam` | デフォルトのチームに戻す（*Possible Targets*が`Everyone`のときは効かない）。 |
| `UseTeamWildlifeAndCreatures` | 野生動物とクリーチャーのチームにする（*Possible Targets*が`Everyone`のときは効かない）。 |
| `SetTeam` | 渡した人と同じチームにする（*Possible Targets*が`Everyone`のときは効かない）。 |
| `GetTarget` | 今の標的を返す。いなければ`false`。 |
| `SetTarget` | 渡した人を標的にする。範囲・見通し・チームの条件を満たすときだけ変わる。 |
| `ClearTarget` | 標的を外して、探し直す。 |
| `SetDamage` | 1発のダメージを設定する。 |
| `SetActivationRange` | 動き出す距離をメートルで設定する（2〜100）。 |
| `SetTargetRange` | 狙う距離をメートルで設定する（2〜100）。2より小さいと狙わなくなる。 |
