# player_spawner_device

> 要約: プレイヤーが島に出てくる場所を決めるデバイスです。出てきた人を知らせ、コードから出し直すこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
開始地点や復帰地点に置くほか、「この地点から出てきた人にだけ」何かをしたいときに使います。1台で全員をまとめて受け持つものではないので、参加人数に合わせて複数置きます。

途中まで進んだ所から復帰させたい場合は、[player_checkpoint_device](../player_checkpoint_device/README.md)を使います。

## 使い方
`SpawnedEvent`は、このデバイスから誰かが出てくるたびに届きます。最初の参加だけでなく、倒されて復帰したときも届くので、「出てくるたびに必要な準備」を書くのに向いています。

次の例は、出てきた人に装備を渡します。スポナーを配列にして、どこから出ても同じ処理になるようにしました。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawn_equipment_device := class(creative_device):

    @editable
    Spawners:[]player_spawner_device = array{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = for (Spawner : Spawners):
            Spawner.SpawnedEvent.Subscribe(OnSpawned)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # 復帰したときにも呼ばれる
    OnSpawned(Agent:agent):void =
        Granter.GrantItem(Agent)
```

最初の1回だけにしたい処理をここに書くと、復帰のたびに繰り返されます。その場合は、渡し終えた人を`[agent]logic`のmapなどに覚えておきます。

## 動きと注意点
- `SpawnPlayer(Player)`は、このデバイスから出し直す関数です。その人が使えないスポナーだった場合は、使える別のスポナーから出ます。1つも無ければ空から降りてきます。
- 生きている人に`SpawnPlayer`を呼んだときの動きは、デバイスの*ShouldRespawnAlivePlayers*で決まります。v44.00で試したときは、呼んで1秒たってもスポナーへ移らず、キャラクターも同じままでした。生きている人を移すのが目的なら、[teleporter_device](../teleporter_device/README.md)か`TeleportTo[]`を使います。

## 宣言
```verse
# Used to spawn an `agent` on an island. Use multiple `player_spawner_device`s to spawn multiple `agent`s.
player_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is spawned from this device.
    # Sends the `agent` that spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawn `Player` from this device.
    # Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
    # If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
    SpawnPlayer<public>(Player:player):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | このデバイスから出てきたときに届く。出てきた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 使えるようにする。 |
| `Disable` | 使えないようにする。 |
| `SpawnPlayer` | `Player`をこのデバイスから出す。使えない場合は別のスポナーから出る。 |

## 関連
- [撃破・リスポーン・観戦と終了判定](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
