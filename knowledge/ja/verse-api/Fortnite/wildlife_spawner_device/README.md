# wildlife_spawner_device

> 要約: イノシシやオオカミのような動物を出すデバイスです。手なずける、背中に乗せる、乗っている間に減るエネルギーを増減する、といった操作もVerseからできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
狩りの獲物、連れて歩く仲間、乗り物代わりの動物を出したいときに使います。人型の敵なら[guard_spawner_device](../guard_spawner_device/README.md)か[npc_spawner_device](../npc_spawner_device/README.md)です。

デバイスを置かずに、動物をScene Graphのentityとして出す方法もあります。ただしv44.00の時点では実験的な機能で、公開する島では使えません（[野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)）。

## 使い方
ボタンを押すと決まった場所に動物が出て、押した人の仲間になり、そのまま乗せてくれる「うまや」です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

stable_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    @editable
    Spawner:wildlife_spawner_device = wildlife_spawner_device{}

    # 動物を出す位置の目印
    @editable
    StableMarker:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        # 出す前に決めておく
        set Spawner.CanTame = true
        set Spawner.CanRide = true
        set Spawner.SpeedMultiplier = 1.5

        loop:
            Agent := CallButton.InteractedWithEvent.Await()
            MaybeAnimal := Spawner.SpawnAt(StableMarker.GetGlobalTransform().Translation)
            if (MaybeAnimal?):
                Spawner.Tame(Agent)
                Spawner.Ride(Agent)
```

動かす前に、詳細パネルの「タイマーでスポーン」（*Spawn on Timer*）をオフにしておきます。オンのままだと、ボタンを押さなくても動物が出てきます。

乗れるかどうかは、出す前に`CanRide`で決めます。設定は次に出る動物から効くので、順番が逆だと、最初の1頭には乗れません。`CanRide`が`false`の配置では、`Ride`を呼んでも`RiddenEvent`は届きませんでした（v44.00）。

`Tame`と`Ride`には、動物ではなくプレイヤーを渡します。`Ride`は、いちばん近い動物の所へその人を移してから乗せる関数です。呼んだ動物に乗せたいので、例のボタンと目印は近くに置き、ほかの動物からは離します。

### 走れる距離を決める
乗っている間のエネルギーは`InitialEnergy`と`MaxEnergy`（0〜100）で決めます。途中のにんじんで回復、沼で消耗、という仕掛けは`RestoreEnergy(Agent)`と`ConsumeEnergy(Agent)`です。1回に増減する量は引数ではなく、`EnergyRestorationAmount`と`EnergyConsumptionAmount`に入れておきます。

### 強さを変える
`Damage`や`MaxHealth`は`?float`です。`false`なら動物ごとの元の値、数を入れるときは`option{50.0}`のように包みます。プレイヤーへのダメージだけを変えたいなら`DamageToPlayer`を使います。

## 動きと注意点
- **上限を超えて`Spawn`を呼ぶと、いちばん古い動物が倒されます。** 出せずに終わるのではなく、入れ替わります。このときの新しい動物は`ForceSpawnedEvent`で知らされます。置いたままの設定では、`GetSpawnLimit`は10で、調べた時点ですでに4頭出ていました（v44.00）。`SpawnAt`の方は、上限に達していると`false`を返します。
- `Despawn(Agent)`は、渡した人が倒したことになり、`EliminatedEvent`が届きます（v44.00）。撃破に報酬を付けているなら、片付けたいだけのときに報酬が出ないよう注意してください。
- 上限からあふれて倒された動物は、`EliminatedEvent`の`Source`が空になります。`Source`があるときだけ報酬を渡せば、狩った分だけを数えられます。
- `SpawnAt`で出る位置は、指定した場所から少しずれることがあります。v44.00では約12cmずれました。
- `DestroySpawner`はデバイスそのものを壊します。その後に`Spawn`を呼んでも、動物は増えませんでした（v44.00）。一時的に止めるだけなら`Disable`を使います。
- `TamedFollowDistance`と`WanderRange`の単位はメートルです。ガードのデバイスの距離はcmなので、数をそのまま写さないようにします。

## 宣言
```verse
# Used to customize the properties of NPCs spawned by this device.
# Changing properties will only affect newly spawned wildlife creatures.
wildlife_spawner_device<public> := class<concrete><final>(creative_device_base):
    # If a value is given, the `Damage` value of the wildlife creature is overridden.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var Damage<public>:?float = external {}

    # If a value is given, the `Damage` value of the wildlife creature is overridden when damaging players.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var DamageToPlayer<public>:?float = external {}

    # If a value is given, the `Damage` value of the wildlife creature is overridden when damaging the environment.
    # If an override is not specified, the default `Damage` of the wildlife creature is used.
    # This value is clamped between 1.0 and 500.0.
    var DamageToEnvironment<public>:?float = external {}

    # If a value is given, the `SpeedMultiplier` value is applied to the default speed of the wildlife creature.
    # If an override is not specified, the wildlife creature moves at its default speed.
    # This value is clamped between 0.1 and 2.0.
    var SpeedMultiplier<public>:float = external {}

    # Distance in meters from the player who tamed it that the wildlife creature will try to stay within.
    # If a value is given, the `TamedFollowDistance` value of the wildlife creature is overridden.
    # If an override is not specified, the default `TamedFollowDistance` of the wildlife creature is used.
    # This value is clamped between 2.0 and 30.0.
    var TamedFollowDistance<public>:?float = external {}

    # Distance in meters from its spawn position from which the wildlife creature will peacefully roam.
    # If a value is given, the `WanderRange` value of the wildlife creature is overridden.
    # If an override is not specified, the default `WanderRange` of the wildlife creature is used.
    # This value is clamped between 10.0 and 100.0.
    var WanderRange<public>:?float = external {}

    # Whether the NPC can receive damage.
    var Invincible<public>:logic = external {}

    # If a value is given, the `MaxHealth` value of the wildlife creature is overridden.
    # If an override is not specified, the default Health of the wildlife creature is used.
    # This value is clamped between 1.0 and 10000.0.
    var MaxHealth<public>:?float = external {}

    # The amount of riding energy the wildlife creature spawns with.
    # This value is clamped between 0 and 100.
    var InitialEnergy<public>:int = external {}

    # The maximum riding energy the wildlife creature spawns with.
    # This value is clamped between 0 and 100.
    var MaxEnergy<public>:int = external {}

    # The amount of riding energy that is restored when the `RestoreEnergy` function is called.
    # This value is clamped between 0 and 100.
    var EnergyRestorationAmount<public>:int = external {}

    # The amount of riding energy that is consumed when the `ConsumeEnergy` function is called.
    # This value is clamped between 0 and 100.
    var EnergyConsumptionAmount<public>:int = external {}

    # If true and the wildlife creature supports being tamed, agents can tame the NPC.
    var CanTame<public>:logic = external {}

    # If true, agents can ride the wildlife creature.
    var CanRide<public>:logic = external {}

    # If true, agents cannot manually use the interact action to dismount from the wildlife creature.
    var PreventDismount<public>:logic = external {}

    # Signaled when this device spawns wildlife.
    # Sends the `agent` wildlife that was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when wildlife is eliminated.
    # `Source` is the `agent` that eliminated the wildlife. If the wildlife was eliminated by a non-agent, or because the oldest wildlife was eliminated as Spawn function was called after spawn count was exceeded, then `Source` is 'false'.
    # `Target` is the wildlife that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when a wildlife eliminates an agent.
    # `Source` is the wildlife that eliminated the agent.
    # `Target` is the agent that was eliminated.
    EliminatingEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is tamed.
    # `Source` is the `agent` that tamed the wildlife.
    # `Target` is the wildlife that was tamed.
    TamedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is untamed.
    # `Source` is the `agent` that tamed the wildlife.
    # `Target` is the wildlife that was untamed.
    UntamedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife is force-spawned and causes the oldest wildlife to be eliminated.
    # Sends the `agent` wildlife that was spawned.
    ForceSpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when wildlife is damaged.
    # `Source` is the `agent` that damaged the wildlife. If the wildlife was damaged by a non-agent then `false` is returned.
    # `Target` is the wildlife that was damaged.
    DamagedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when wildlife eats a pickup such as a Shroom or Meat.
    #  Sends the wildlife that ate something.
    SomethingIsEatenEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` rides wildlife.
    # `Source` is the `agent` that started riding the wildlife.
    # `Target` is the wildlife that was ridden.
    RiddenEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Signaled when an `agent` dismounts wildlife.
    # `Source` is the `agent` that dismounted the wildlife.
    # `Target` is the wildlife that was dismounted.
    DismountedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets the count on the *Total Spawn Count* option.
    (/Fortnite.com/Devices/wildlife_spawner_device:)Reset<public>():void = external {}

    # Spawns wildlife from this device. If spawn count is exceeded the oldest wildlife will be eliminated.
    Spawn<public>():void = external {}

    # Despawns wildlife. `Agent` is marked as the one who eliminated the wildlife.
    Despawn<public>(Agent:agent):void = external {}

    # Destroys this device, marking `Agent` as the destroyer of the device.
    DestroySpawner<public>(Agent:agent):void = external {}

    # Tames wildlife, making them AI partners of `Agent`.
    Tame<public>(Agent:agent):void = external {}

    # Untames any tamed wildlife that belong to `Agent`.
    Untame<public>(Agent:agent):void = external {}

    # Untames all wildlife.
    UntameAll<public>():void = external {}

    # Teleports `Agent` to the nearest wildlife, then `Agent` mounts that wildlife.
    Ride<public>(Agent:agent):void = external {}

    # Dismounts `Agent` from wildlife.
    Dismount<public>(Agent:agent):void = external {}

    # Dismounts all `agent`s from wildlife.
    DismountAll<public>():void = external {}

    # Restores energy to wildlife belonging to `Agent` by *Energy Restore Amount*.
    RestoreEnergy<public>(Agent:agent):void = external {}

    # Restores energy to wildlife by *Energy Restore Amount*.
    RestoreEnergyForAll<public>():void = external {}

    # Consumes energy from wildlife belonging to `Agent` by *Energy Consume Amount*.
    ConsumeEnergy<public>(Agent:agent):void = external {}

    # Consumes energy from wildlife by *Energy Consume Amount*.
    ConsumeEnergyForAll<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Damage` | `var ?float` | 与えるダメージ（1.0〜500.0）。`false`なら、動物ごとの元の値。 |
| `DamageToPlayer` | `var ?float` | プレイヤーに与えるダメージ（1.0〜500.0）。`false`なら、動物ごとの元の値。 |
| `DamageToEnvironment` | `var ?float` | 建物などの環境に与えるダメージ（1.0〜500.0）。`false`なら、動物ごとの元の値。 |
| `SpeedMultiplier` | `var float` | 動物の元の速さに掛ける倍率（0.1〜2.0）。 |
| `TamedFollowDistance` | `var ?float` | 手なずけた人から離れすぎないようにする距離（メートル、2.0〜30.0）。`false`なら、動物ごとの元の値。 |
| `WanderRange` | `var ?float` | 戦っていないときに、出た位置から歩き回る距離（メートル、10.0〜100.0）。`false`なら、動物ごとの元の値。 |
| `Invincible` | `var logic` | 無敵にするかどうか。`true`なら、ダメージを受けない。 |
| `MaxHealth` | `var ?float` | 最大体力（1.0〜10000.0）。`false`なら、動物ごとの元の値。 |
| `InitialEnergy` | `var int` | 出たときの騎乗エネルギー（0〜100）。 |
| `MaxEnergy` | `var int` | 騎乗エネルギーの最大値（0〜100）。 |
| `EnergyRestorationAmount` | `var int` | `RestoreEnergy`を呼んだときに回復する量（0〜100）。 |
| `EnergyConsumptionAmount` | `var int` | `ConsumeEnergy`を呼んだときに減る量（0〜100）。 |
| `CanTame` | `var logic` | `true`なら、手なずけに対応した動物をプレイヤーが手なずけられる。 |
| `CanRide` | `var logic` | `true`なら、プレイヤーが乗れる。 |
| `PreventDismount` | `var logic` | `true`なら、プレイヤーは自分の操作では降りられない。 |
| `SpawnedEvent` | `listenable(agent)` | 動物が出たときに届く。出た動物を渡す。 |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | 動物が倒されたときに届く。`Source`は倒した人、`Target`は倒された動物。人以外に倒されたときと、上限を超えて`Spawn`を呼び、いちばん古い動物が消えたときは、`Source`が`false`。 |
| `EliminatingEvent` | `listenable(device_ai_interaction_result)` | 動物が誰かを倒したときに届く。`Source`は倒した動物、`Target`は倒された相手。 |
| `TamedEvent` | `listenable(device_ai_interaction_result)` | 動物が手なずけられたときに届く。`Source`は手なずけた人、`Target`はその動物。 |
| `UntamedEvent` | `listenable(device_ai_interaction_result)` | 手なずけが解けたときに届く。`Source`は手なずけていた人、`Target`はその動物。 |
| `ForceSpawnedEvent` | `listenable(agent)` | 上限を超えて動物が出て、いちばん古い動物が消えるときに届く。新しく出た動物を渡す。 |
| `DamagedEvent` | `listenable(device_ai_interaction_result)` | 動物がダメージを受けたときに届く。`Source`は与えた人（人でなければ`false`）、`Target`は受けた動物。 |
| `SomethingIsEatenEvent` | `listenable(agent)` | 動物がキノコや肉などの落ちている物を食べたときに届く。食べた動物を渡す。 |
| `RiddenEvent` | `listenable(device_ai_interaction_result)` | 人が動物に乗ったときに届く。`Source`は乗った人、`Target`は乗られた動物。 |
| `DismountedEvent` | `listenable(device_ai_interaction_result)` | 人が動物から降りたときに届く。`Source`は降りた人、`Target`は乗られていた動物。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。無効の間の`Spawn`は何も出さない（v44.00）。 |
| `Reset` | *Total Spawn Count*（出した数の合計）のカウントを0に戻す。 |
| `Spawn` | 動物を1頭出す。上限を超えるときは、いちばん古い動物が倒される。 |
| `Despawn` | 出ている動物を消す。渡した人が倒したことになる。 |
| `DestroySpawner` | デバイスそのものを壊す。渡した人が壊したことになる。 |
| `Tame` | 動物を、渡した人の仲間にする。`TamedEvent`が届く。 |
| `Untame` | 渡した人の仲間になっている動物を、野生に戻す。 |
| `UntameAll` | 仲間になっている動物を、すべて野生に戻す。 |
| `Ride` | 渡した人を、いちばん近い動物の所へ移して乗せる。 |
| `Dismount` | 渡した人を動物から降ろす。乗っていなければ何も起きない。 |
| `DismountAll` | 乗っている人を全員降ろす。 |
| `RestoreEnergy` | 渡した人の動物のエネルギーを`EnergyRestorationAmount`だけ増やす。 |
| `RestoreEnergyForAll` | すべての動物のエネルギーを`EnergyRestorationAmount`だけ増やす。 |
| `ConsumeEnergy` | 渡した人の動物のエネルギーを`EnergyConsumptionAmount`だけ減らす。 |
| `ConsumeEnergyForAll` | すべての動物のエネルギーを`EnergyConsumptionAmount`だけ減らす。 |
| `GetSpawnLimit` | 同時に出せる数の上限を返す。 |
| `GetAgents` | このデバイスが出した動物のうち、今いるものを返す。 |
| `SpawnAt` | 位置と向きを決めて動物を出し、読み込みを待って返す。上限に達していれば`false`。`?Rotation`を省くとデバイスの向きになる。 |

## 関連
- [野生動物をVerseから出す](../../../uefn/04_Gameplay_Platform/WildlifeEntities.md)
- [NPCスポナーとNPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
