# supply_drop_spawner_device

> 要約: 空中から落下するサプライドロップを生成・設定するデバイス。カスタム武器や物資を提供でき、バルーン破壊・開封・着地・クレート破壊のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to spawn and configure an aerial supply drop that can provide players with customized weapons/supplies.
supply_drop_spawner_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the balloon on the supply crate is popped.
    # Sends the `?agent` that popped the balloon. If no `agent` popped the balloon returns `false`.
    BalloonPoppedEvent<public>:listenable(?agent) = external {}

    # Signaled when the supply crate is opened.
    # Sends the `agent` that opened the crate.
    OpenedEvent<public>:listenable(agent) = external {}

    # Signaled when the supply crate lands for the first time.
    LandingEvent<public>:listenable(tuple()) = external {}

    # Signaled when the supply crate is destroyed.
    # Sends the destroying `agent`. If no `agent` destroyed the crate then `false` is returned.
    DestroyCrateEvent<public>:listenable(?agent) = external {}

    # Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team.
    Spawn<public>(Agent:agent):void = external {}

    # Spawns a supply drop provided one hasn't already spawned.
    Spawn<public>():void = external {}

    # Destroys the balloon and causes the supply crate to freefall.
    DestroyBalloon<public>():void = external {}

    # Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action.
    Open<public>(Agent:agent):void = external {}

    # Locks the supply crate so `agent`s cannot open it.
    Lock<public>():void = external {}

    # Unlocks the supply crate so `agent`s can open it.
    Unlock<public>():void = external {}

    # Destroys supply drops spawned by this device.
    DestroySpawnedDrops<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `BalloonPoppedEvent` | `BalloonPoppedEvent<public>:listenable(?agent) = external {}` | supply crate の風船が割られたときに通知する。風船を割った `?agent` を送る。割った `agent` がいなければ `false` を返す。 |
| `OpenedEvent` | `OpenedEvent<public>:listenable(agent) = external {}` | supply crate が開けられたときに通知する。crate を開けた `agent` を送る。 |
| `LandingEvent` | `LandingEvent<public>:listenable(tuple()) = external {}` | supply crate が初めて着地したときに通知する。 |
| `DestroyCrateEvent` | `DestroyCrateEvent<public>:listenable(?agent) = external {}` | supply crate が破壊されたときに通知する。破壊した `agent` を送る。crate を破壊した `agent` がいなければ `false` が返る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Spawn](Spawn.md) | まだスポーンしていなければ、サプライドロップをスポーンする。*Owning Team* は `Agent` のチームに設定される。`Agent` を渡さないオーバーロードもある。 |
| [DestroyBalloon](DestroyBalloon.md) | 気球を破壊して、サプライクレートを自由落下させる。 |
| [Open](Open.md) | ロック状態にかかわらず、サプライクレートを開く。`Agent` が開く操作のインスティゲーターになる。 |
| [Lock](Lock.md) | サプライクレートをロックして、`agent` が開けられないようにする。 |
| [Unlock](Unlock.md) | サプライクレートのロックを解除して、`agent` が開けられるようにする。 |
| [DestroySpawnedDrops](DestroySpawnedDrops.md) | このデバイスがスポーンしたサプライドロップを破壊する。 |
