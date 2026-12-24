# carryable_spawner_device

> 要約: 持ち運べる物を1つ出すデバイスです。拾う・落とす・投げる・ぶつかる・爆発する、のそれぞれをイベントで受け取れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
運んで届ける荷物、投げてぶつける球、持っていると爆発する爆弾のように、「いま誰が持っているか」がルールになる遊びに使います。旗のように、取って届けることを得点にするアイテムなら、[capture_item_spawner_device](../capture_item_spawner_device/README.md)です。

## 使い方
爆弾の押し付け合いを作ってみます。始まってから20秒で爆発し、最後に持っていた人が失点します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hot_potato_device := class(creative_device):

    @editable
    StartButton:button_device = button_device{}

    @editable
    Bomb:carryable_spawner_device = carryable_spawner_device{}

    # 失点の値を入れておく
    @editable
    PenaltyScore:score_manager_device = score_manager_device{}

    @editable
    FuseSeconds:float = 20.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{Bomb.ExplodeEvent.Subscribe(OnExploded)}
        loop:
            Agent := StartButton.InteractedWithEvent.Await()
            if (Starter := player[Agent]):
                Bomb.Spawn()
                Bomb.ForcePlayerToCarry(Starter)
                Sleep(FuseSeconds)
                # 人を渡さないので、最後に持っていた人が ExplodeEvent に届く
                Bomb.Explode()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnExploded(MaybeLoser:?agent, CaughtInBlast:[]agent):void =
        if (Loser := MaybeLoser?):
            PenaltyScore.Activate(Loser)
```

デフォルトの設定では、ゲームの開始時に自動で1つ出て、投げたり落としたりして何かに当たると爆発し、5秒後にまた出てきます。20秒ちょうどで爆発する爆弾にするには、詳細パネルで次の5つをオフにします。

- 「自動的にスポーン」（*Spawn Automatically*）
- 「自動でリスポーン」（*Respawn Automatically*）
- 投げて当たったときの爆発（*Explode on Throw Impact*）
- 「衝突時に爆発」（*Explode on Collision*）
- 「運搬可能物がダメージを受けるか」（*Carryable Takes Damage*）

`ForcePlayerToCarry`は、離れている人の手元にも物を移します。渡せるのは`agent`ではなく`player`なので、`player[Agent]`で変換してから呼びます。乗り物に乗っている人や、デバイスのフィルターに合わない人では何も起きません。持てたかどうかは`PickUpEvent`で分かります。

いま誰が持っているかは`CarryingAgent`、いまの位置は`CarryableObjectTransform`です。どちらも空のことがあるので、`?`で取り出します。

### 手放したことを受ける
手放し方によって届くイベントが分かれています。

| イベント | 届くとき |
| --- | --- |
| `DropEvent` | 落とした。倒された、乗り物に乗ったなどで落とさせられたときも含む |
| `ThrowEvent` | 投げた |
| `ReleaseEvent` | 理由を問わず手放した。上の2つに加えて、消えた、ほかの人に取られた、も含む |

持っている間だけ足を遅くするような処理は、`PickUpEvent`で始めて`ReleaseEvent`で戻します。`DropEvent`だけで戻すと、投げたときに遅いままになります。

### 当たった相手を受ける
`AgentCollideEvent`は、ダメージが0でも届きます。中身の[carryable_spawner_agent_impact_result](../carryable_spawner_agent_impact_result/README.md)には、当てた人と当たった人、ダメージ、直接投げて当たったのかどうかが入っています。ドッジボールなら、`ImpactedFromThrow?`のときだけアウトにすれば、転がった球に触れた人を除けます。

## 動きと注意点
- 出せるのは1つだけです。残っている間に`Spawn`を呼んでも増えません。
- 持っている間に`Despawn`を呼ぶと、手元からも消えます（v44.00）。`Disable`でも、出ている物は消えます。
- 爆発すると物は無くなります（v44.00）。「自動でリスポーン」がオンなら、デフォルトで5秒後にまた出ます。出す時機をコードで決めるならオフにして、`Spawn`を呼びます。
- `ExplodeEvent`が渡す`?agent`は、`Explode(Agent)`に渡した人か、壊した人です。どちらもいなければ、最後に持っていた人になります。
- 体力やダメージの変数は、詳細パネルの設定につながっています。名前が違う物もあり、`ImpactDamage`は*Impact Character Damage*、`CanTakeDamage`は*Takes Damage*です。`ImpactDamage`は、ぶつかる勢いで増減してから相手に入ります。

## 宣言
```verse
# Used to spawn a carryable object into the experience.
carryable_spawner_device<public> := class<concrete><final>(creative_device_base, enableable):
    # Spawn the carryable from the device if it doesn't currently exist.
    Spawn<public>():void = external {}

    # Despawn the carryable, if it exists.
    Despawn<public>():void = external {}

    # Signaled when the carryable spawns, either by the `Spawn` function, or by timer.
    SpawnEvent<public>:listenable(tuple()) = external {}

    # Fails if the carryable does not exist in-world.
    IsSpawned<public>()<decides><reads>:void = external {}

    # Explode the carryable, if it exists.
    Explode<public>():void = external {}

    # Explode the carryable, if it exists.
    # Assigns the provided `agent` as the explosion instigator.
    Explode<public>(Agent:agent):void = external {}

    # Signaled when the carryable explodes.
    # Returns the instigating `agent`, if one exists.
    #  * The `agent` provided to the *Explode* function, or the agent who dealt lethal damage to the carryable.
    #  * Otherwise, the `agent` who most recently carried the item.
    # Returns an array of `agent`s affected by the explosion.
    ExplodeEvent<public>:listenable(tuple(?agent, []agent)) = external {}

    # Forces the carryable to be carried by the provided `player`, teleporting it into their hands.
    # If not in a viable state to carry the item (such as in a vehicle), or if the `player` fails the device's filters, it is ignored.
    ForcePlayerToCarry<public>(Player:player):void = external {}

    # Signaled when `agent` picks up the carryable.
    PickUpEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` drops the carryable.
    # Includes manual drop as well as force drop, which can occur on entering a state that doesn't support carrying, such as elimination.
    DropEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` throws the carryable.
    ThrowEvent<public>:listenable(agent) = external {}

    # Signaled when `agent` stops carrying the carryable.
    # This includes dropping, throwing, despawning, or force pickup by another player.
    ReleaseEvent<public>:listenable(agent) = external {}

    # Signaled when the carryable collides with an agent.
    # Damage applied is based off the collision velocity, as well as the device's *Impact Damage* settings.
    # This event will fire even if the damage applied is 0.
    AgentCollideEvent<public>:listenable(carryable_spawner_agent_impact_result) = external {}

    # The `agent` carrying the carryable, if one exists.
    var<private> CarryingAgent<public>:?agent = external {}

    # The carryable transform, if the carryable exists in-world.
    var<private> CarryableObjectTransform<public>:?(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Maps to the device option for *Initial Spawn Velocity*.
    # The velocity (in meters per second) applied to the carryable when it first spawns.
    var InitialSpawnVelocity<public>:float = external {}

    # Maps to the device option for *Initial Spawn Angle*.
    # The angle (in degrees) of the cone from which the carryable will be randomly tossed when it first spawns.
    var InitialSpawnAngle<public>:float = external {}

    # Maps to the device option for *Takes Damage*.
    # Whether or not the carryable takes damage / can be destroyed.
    var CanTakeDamage<public>:logic = external {}

    # Maps to the device option for *Starting Health*.
    # Describes how much health the carryable spawns with.
    var StartingHealth<public>:float = external {}

    # Maps to the device option for *Impact Character Damage*.
    # Describes how much damage is done to characters hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactDamage<public>:float = external {}

    # Maps to the device option for *Impact Environmental Damage*.
    # Describes how much damage is done to world objects hit by the carryable.
    # This value is scaled by the impact magnitude to calculate the applied damage.
    var ImpactEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Character Damage*.
    # Describes how much damage is done to characters caught in the carryable explosion.
    var ExplosionDamage<public>:float = external {}

    # Maps to the device option for *Explosion Environmental Damage*.
    # Describes how much damage is done to world objects caught in the carryable explosion.
    var ExplosionEnvironmentalDamage<public>:float = external {}

    # Maps to the device option for *Explosion Radius*.
    # Describes the radius (in meters) of the carryable explosion.
    var ExplosionRadius<public>:float = external {}

    # Maps to the device option for *Explosion Impulse*.
    # Describes the strength of the knockback impulse applied by the carryable explosion.
    var ExplosionImpulse<public>:float = external {}

    # Set the mesh of the carryable.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMesh<public>(Mesh:mesh):void = external {}

    # Set the material of the carryable.
    # Index describes which material index on the mesh the material will apply to.
    # This will update immediately if already spawned, and also apply to any carryable spawned from this device in the future.
    SetCarryableMaterial<public>(Material:material, ?Index:int = external {}):void = external {}

    # Enables this device, allowing it to listen for inputs and send events.
    Enable<override>():void = external {}

    # Disables this device, preventing it from listening for inputs and sending events.
    # When disabled, the carryable is unspawned, if it exists.
    Disable<override>():void = external {}

    # Succeeds if the object is enabled, fails if it is disabled.
    IsEnabled<override>()<transacts><decides>:void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SpawnEvent` | `listenable(tuple())` | 物が出たときに届く。`Spawn`でも、タイマーでも届く。 |
| `ExplodeEvent` | `listenable(tuple(?agent, []agent))` | 爆発したときに届く。爆発させた人（いなければ最後に持っていた人）と、巻き込まれた人の配列を渡す。 |
| `PickUpEvent` | `listenable(agent)` | 拾ったときに届く。拾った人を渡す。 |
| `DropEvent` | `listenable(agent)` | 落としたときに届く。倒されるなどして落とさせられたときも含む。 |
| `ThrowEvent` | `listenable(agent)` | 投げたときに届く。投げた人を渡す。 |
| `ReleaseEvent` | `listenable(agent)` | 理由を問わず、持つのをやめたときに届く。 |
| `AgentCollideEvent` | `listenable(carryable_spawner_agent_impact_result)` | 人に当たったときに届く。ダメージが0でも届く。 |
| `CarryingAgent` | `?agent` | いま持っている人。いなければ`false`。読むだけ。 |
| `CarryableObjectTransform` | `?(/UnrealEngine.com/Temporary/SpatialMath:)transform` | いまの位置と向き。物が無ければ`false`。読むだけ。 |
| `InitialSpawnVelocity` | `var float` | 出た瞬間に与える速さ（メートル毎秒）。 |
| `InitialSpawnAngle` | `var float` | 出るときに、ばらけて飛ぶ方向の広さ（円錐の角度、度）。 |
| `CanTakeDamage` | `var logic` | ダメージを受けるか（壊せるか）どうか。 |
| `StartingHealth` | `var float` | 出たときの体力。 |
| `ImpactDamage` | `var float` | ぶつかった相手に与えるダメージ。実際の量は、当たりの強さで増減する。 |
| `ImpactEnvironmentalDamage` | `var float` | ぶつかった物に与えるダメージ。実際の量は、当たりの強さで増減する。 |
| `ExplosionDamage` | `var float` | 爆発に巻き込まれた人に与えるダメージ。 |
| `ExplosionEnvironmentalDamage` | `var float` | 爆発に巻き込まれた物に与えるダメージ。 |
| `ExplosionRadius` | `var float` | 爆発の半径（メートル）。 |
| `ExplosionImpulse` | `var float` | 爆発で吹き飛ばす強さ。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Spawn` | 物を出す。すでにあれば何もしない。 |
| `Despawn` | 出ている物を消す。 |
| `IsSpawned` | 物が出ていれば成功する。 |
| `Explode` | 爆発させる。`Agent`を渡すと、その人が爆発させたことになる。 |
| `ForcePlayerToCarry` | 渡した人の手元へ移して、持たせる。持てない状態なら何もしない。 |
| `SetCarryableMesh` | 物のメッシュを変える。出ている物にも、これから出る物にも効く。 |
| `SetCarryableMaterial` | 物のマテリアルを変える。`?Index`はメッシュの何番目のマテリアルか。出ている物にも、これから出る物にも効く。 |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。出ている物も消える。 |
| `IsEnabled` | 有効なら成功し、無効なら失敗する。 |

## 関連
- [従来デバイスの動きのメモ](../../../uefn/04_Gameplay_Platform/ClassicDeviceBehaviorNotes.md)
