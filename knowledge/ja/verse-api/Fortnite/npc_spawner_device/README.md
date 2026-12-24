# npc_spawner_device

> 要約: NPCを出すデバイスです。出すNPCはキャラクター定義のアセットで決め、Verseからは出す時と場所、片付けを操作します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
待ち伏せ、ウェーブ制の敵、案内役のNPCなど、コードの進み具合に合わせて出したいときに使います。出たNPCを歩かせたり話させたりするのは、このデバイスではなくNPC側の処理です（[NPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)）。

## 使い方
次の例は、踏むと目印の場所に敵が出て、全員倒すと扉が開く待ち伏せです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 踏むと目印の場所に敵が出て、全員倒すと扉のバリアが消える
ambush_device := class(creative_device):
    @editable
    AmbushTrigger:trigger_device = trigger_device{}

    # 同時に出せる数を、目印の数以上にしておく
    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    @editable
    Markers:[]creative_prop = array{}

    @editable
    DoorBarrier:barrier_device = barrier_device{}

    var DefeatedCount:int = 0

    OnBegin<override>()<suspends>:void =
        Spawner.EliminatedEvent.Subscribe(OnEliminated)
        AmbushTrigger.TriggeredEvent.Await()

        var SpawnedCount:int = 0
        for (Marker : Markers):
            MaybeEnemy := Spawner.SpawnAt(Marker.GetGlobalTransform().Translation)
            if (MaybeEnemy?):
                set SpawnedCount += 1

        # 出せた数だけ倒されるのを待つ
        loop:
            if (DefeatedCount >= SpawnedCount):
                break
            Sleep(0.5)
        DoorBarrier.Disable()

    OnEliminated(Result:device_ai_interaction_result):void =
        set DefeatedCount += 1
```

コードで出す所を決めるなら、デバイス側の自動で出す設定は切っておきます。切り忘れると、踏む前から敵がいます。

`SpawnAt`は読み込みを待って、出したNPCを`?agent`で返します。出せなければ`false`なので、出せた数だけを数えています。目印の数をそのまま待つと、1体でも出なかったときに扉が開きません。

## 動きと注意点
### 出てこないとき
まず数の上限を見ます。上限に達していると、`SpawnAt`は`false`を返します。v44.00のデフォルトでは同時に1体までで、1体いる間の`SpawnAt`は`false`でした。まとめて出すなら、デバイスの設定を先に増やしておきます。

`Spawn`は、デバイスを無効にしている間は何も起きません。先に`Enable`を呼びます。出した数の合計が上限に達したときは、`Reset`で数え直すと、また出せるようになります。

### SpawnとSpawnAt
`Spawn`はデバイスの場所に1体出し、結果を待たずに次へ進みます。出たNPCは`SpawnedEvent`で受け取ります。場所を決めたい、出したNPCをすぐ使いたい、というときは`SpawnAt`です。向きは`?Rotation := option{…}`で渡し、省くとデバイスの向きになります。

### 出した直後のNPC
`SpawnAt`から戻った直後は、キャラクターなどがまだ取れないことがあります。1回で諦めずに、0.1秒おきに何回か試します。

### 倒した人に報酬を渡す
`EliminatedEvent`の`Source`が倒した人です。落下などで倒れたときは空なので、中身があるときだけ渡します。

### 片付け
`DespawnAll(false)`で、このデバイスから出たNPCを全員消せます。`option{Agent}`を渡すと、その人が倒した扱いになります。

## 宣言
```verse
# Used to spawn NPCs made with Character Definition asset.
npc_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a character is spawned.
    # Sends the `agent` character who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when a character is eliminated.
    # `Source` is the `agent` that eliminated the character. If the character was eliminated by a non-agent then `Source` is 'false'.
    # `Target` is the character that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device. Characters will start to spawn.
    Enable<public>():void = external {}

    # Disables this device. Characters will despawn if *Despawn AIs When Disabled* is set.
    Disable<public>():void = external {}

    # Resets the spawn count allowing spawning of a new batch of characters.
    (/Fortnite.com/Devices/npc_spawner_device:)Reset<public>():void = external {}

    # Set the NPC character definition to use. Fails if the character type is different from one in the current definition.
    SetNPCCharacterDefinition<public>(CharacterDefinition:npc_character_definition)<transacts><decides>:void = external {}

    # Tries to spawn a character.
    Spawn<public>():void = external {}

    # Despawns all characters. If set, `Instigator` will be considered as the eliminator of those characters.
    DespawnAll<public>(Instigator:?agent):void = external {}

    # Spawn a NPC at the given position. When Rotation is not provided, it will default to the Device`s rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the NPC before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}

    # Get all agents created by this device.
    GetAgents<public>()<transacts>:[]agent = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `SpawnedEvent` | NPCが出たときに知らせる。 |
| `EliminatedEvent` | NPCが倒されたときに知らせる。`Source`が倒した側、`Target`が倒されたNPC。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | デバイスを有効にする。自動で出す設定なら、NPCが出始める。 |
| `Disable` | 無効にする。出ているNPCも消えるかは、デバイスの設定で決まる。 |
| `Reset` | 出した数を数え直し、また出せるようにする。 |
| `SetNPCCharacterDefinition` | 出すNPCの定義を替える。今の定義と種類が違うと失敗する。 |
| `Spawn` | デバイスの場所に1体出す。 |
| `DespawnAll` | 出したNPCを全員消す。 |
| `SpawnAt` | 指定した位置（cm）に1体出し、そのNPCを返す。 |
| `GetAgents` | 出したNPCのうち、今いる全員を返す。 |

## 関連
- [ウェーブのサンプル](../../../uefn/06_Samples/WaveSpawner.md)
- [NPCスポナーとNPCの制御](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
