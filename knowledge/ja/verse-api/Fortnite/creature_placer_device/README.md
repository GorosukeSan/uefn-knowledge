# creature_placer_device

> 要約: 決めた場所に、クリーチャーを1体出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
宝箱の番人や、扉の前の中ボスのように、「この1体を倒したら次へ」という場面に合います。群れを出すなら[creature_spawner_device](../creature_spawner_device/README.md)です。敵を出すデバイスの選び方も、そちらにまとめてあります。

## 使い方
次の例は、番人を倒すと宝箱の鍵が開きます。60秒たつと、番人と宝箱を元に戻します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

chest_guardian_device := class(creative_device):

    @editable
    Guardian:creature_placer_device = creature_placer_device{}

    @editable
    Chest:hero_chest_device = hero_chest_device{}

    @editable
    RewardGranter:item_granter_device = item_granter_device{}

    @editable
    RestoreSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        Chest.LockForAll()
        loop:
            MaybeWinner := Guardian.EliminatedEvent.Await()
            # 誰が倒したかに関係なく、先へ進める
            Chest.UnlockForAll()
            if (Winner := MaybeWinner?):
                RewardGranter.GrantItem(Winner)
            Sleep(RestoreSeconds)
            # 鍵のデフォルトを閉に戻してから、中身を入れ直す
            Chest.LockForAll()
            Chest.Reset()
            Guardian.Spawn()
```

1体しか出さないので、数を数える必要がありません。`EliminatedEvent`を1回待てば、それが番人の倒れた合図です。

最初の1体は、コードから出していません。デフォルトではゲーム開始で有効になり（「ゲームフェーズで有効化」（*Enable on Game Phase*））、人が「作動範囲」（*Activation Range*）（デフォルトは7タイル）に近づくと現れるためです。`Spawn`を使うのは2体目からです。

番人をその場に居続けさせるには、「デスポーンタイプ」（*Despawn Type*）を「デスポーンしない」（*Do Not Despawn*）に変えます。デフォルトでは、人が9タイルより離れると番人が消えてしまい、倒すまで開かない宝箱の番になりません。

倒した人に渡す物があるなら、イベントが渡す`?agent`を取り出して使います。乗り物などで倒されたときは`false`なので、進行の処理は人の有無に関係なく動かし、報酬だけを`if`の中に書きます。

## 動きと注意点
- 倒させずに片付けたいときは`Despawn`を使います。
- デフォルトでは、前に出した1体が残っている間は、次の1体が出ません（「必要時にのみスポーン」（*Spawn Only If Needed*））。
- `SpawnAt`を使うと、デバイスの場所ではなく渡した位置に出せます。上限に達していると`false`が返ります。

## 宣言
```verse
# Used to spawn a creature at a specified location.
creature_placer_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when a creature is spawned.
    # Sends the `agent` creature who was spawned.
    SpawnedEvent<public>:listenable(agent) = external {}

    # Signaled when the creature is eliminated.
    #  * Sends the `agent` that eliminated the creature.
    #  * Sends `false` if the creature was eliminated by something other than an `agent` (e.g. a vehicle).
    EliminatedEvent<public>:listenable(?agent) = external {}

    # Spawns the creature.
    Spawn<public>():void = external {}

    # Despawns the creature.
    Despawn<public>():void = external {}

    # Spawn a creature at the given position. When Rotation is not provided, it will default to the Device's rotation.
    # Returns the agent spawned or false if the device has reached its maximum spawn count.
    # This function is '<suspends>' because it takes time to load the creature before it can be returned.
    SpawnAt<public>(Position:(/Verse.org/SpatialMath:)vector3, ?Rotation:?(/Verse.org/SpatialMath:)rotation = external {})<suspends>:?agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `SpawnedEvent` | `listenable(agent)` | 出たクリーチャーを渡す。 |
| `EliminatedEvent` | `listenable(?agent)` | 倒されたときに届く。倒した人を渡し、乗り物などなら`false`。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Spawn` | クリーチャーを出す。 |
| `Despawn` | クリーチャーを消す。 |
| `SpawnAt` | 指定した位置に出して返す。上限なら`false`。回転を省くとデバイスの向き。 |
