# creature_spawner_device

> 要約: クリーチャーの群れを、決めた間隔で波のように出し続けるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
防衛戦のように、敵が次々に来る場面で使います。敵を出すデバイスは、出し方と相手で選びます。

| 出したい敵 | 使うデバイス |
| --- | --- |
| 波のように出続けるクリーチャー | `creature_spawner_device` |
| 決めた場所の1体だけのクリーチャー | [creature_placer_device](../creature_placer_device/README.md) |
| 持ち場で撃ってくるボット | [sentry_device](../sentry_device/README.md) |
| 見回りをして、雇うこともできるガード | [guard_spawner_device](../guard_spawner_device/README.md) |
| 動物 | [wildlife_spawner_device](../wildlife_spawner_device/README.md) |

体力や速さは[creature_manager_device](../creature_manager_device/README.md)で変えます。

## 使い方
次の例は、トリガーで襲撃が始まり、合計20体を倒すと収まります。残ったクリーチャーも片付けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

creature_raid_device := class(creative_device):

    @editable
    StartTrigger:trigger_device = trigger_device{}

    @editable
    Spawner:creature_spawner_device = creature_spawner_device{}

    @editable
    GoalCount:int = 20

    OnBegin<override>()<suspends>:void =
        Spawner.Disable()
        loop:
            StartTrigger.TriggeredEvent.Await()
            Spawner.Enable()
            WaitForEliminations()
            # 先に止めてから、残りを片付ける
            Spawner.Disable()
            Spawner.EliminateCreatures()

    WaitForEliminations()<suspends>:void =
        var Count:int = 0
        loop:
            Spawner.EliminatedEvent.Await()
            set Count += 1
            if (Count >= GoalCount):
                break
```

置くときに、「スポーン後にスポナーにダメージを与える」（*Damage Spawner After Spawn*）をオフにします。デフォルトではオンで、敵を出すたびにスポナー自身がダメージを受け、目標の数に届く前に壊れることがあります。プレイヤーにも壊させたくない場合は、「インビンシブルスポナー」（*Invincible Spawner*）をオンにします。

倒した数だけでなく、終わらせる順番も大事です。先に`Disable`で新しく出ないようにしてから、`EliminateCreatures`で残りを消します。逆にすると、消している間に次の波が出る余地が残ります。

### 倒した人を知るとき
`EliminatedEvent`は、`Source`に倒した側、`Target`に倒されたクリーチャーを入れて渡します。落下などで倒れたときは`Source`が空なので、得点を渡すなら`if (Agent := Result.Source?)`で取り出します。

### 場所を決めて1体出すとき
`SpawnAt`は、渡した位置に1体出して、その`agent`を返します。モデルの読み込みを待つ`<suspends>`の関数です。デバイスの上限まで出ていると`false`が返るので、出た前提で次の処理を書かないようにします。

## 動きと注意点
- 敵が出るのは、人が「作動範囲」（*Activation Range*）（デフォルトは7タイル）に近づいてからです。
- 同時に出る数は、デフォルトで4体です（「クリーチャーの数」（*Number of Creatures*））。合計の数には上限が無く、倒されるたびに次が出ます。
- 出たクリーチャーは、人が9タイルより離れると消えます（「デスポーン範囲」（*Despawn Range*））。広い場所で守らせるなら広げておきます。
- 上限は`GetSpawnLimit`で読めます。変える関数は無いので、デバイスの設定で決めておきます。
- `DestroySpawner`はデバイスそのものを壊します。あとでまた使うなら、`Disable`で止めておきます。

## 宣言
```verse
# Used to spawn one or more waves of creatures of customizable types at selected time intervals.
creature_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is `<suspends>` because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}

    # Signaled when a creature is eliminated.
    #  `Source` is the `agent` that has eliminated the creature. If the creature was eliminated by a non-agent then `Source` is 'false'.
    #  `Target` is the creature that was eliminated.
    EliminatedEvent<public>:listenable(device_ai_interaction_result) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Destroys this device.
    DestroySpawner<public>():void = external {}

    # Eliminates all creatures spawned by this device.
    EliminateCreatures<public>():void = external {}

    # Returns the spawn limit of the device.
    GetSpawnLimit<public>()<transacts>:int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | 出たクリーチャーを渡す。 |
| `EliminatedEvent` | `listenable(device_ai_interaction_result)` | クリーチャーが倒されたときに届く。`Source`が倒した側、`Target`がクリーチャー。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SpawnAt` | 指定した位置に1体出して返す。上限なら`false`。回転を省くとデバイスの向き。 |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `DestroySpawner` | このデバイスを壊す。 |
| `EliminateCreatures` | このデバイスが出したクリーチャーをすべて倒す。 |
| `GetSpawnLimit` | 出せる数の上限を返す。 |
