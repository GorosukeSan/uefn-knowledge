# supply_drop_spawner_device

> 要約: 空中から落下するサプライドロップを生成・設定するデバイス。カスタム武器や物資を提供でき、バルーン破壊・開封・着地・クレート破壊のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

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
| `BalloonPoppedEvent` | `BalloonPoppedEvent<public>:listenable(?agent) = external {}` | Signaled when the balloon on the supply crate is popped. Sends the `?agent` that popped the balloon. If no `agent` popped the balloon returns `false`. |
| `OpenedEvent` | `OpenedEvent<public>:listenable(agent) = external {}` | Signaled when the supply crate is opened. Sends the `agent` that opened the crate. |
| `LandingEvent` | `LandingEvent<public>:listenable(tuple()) = external {}` | Signaled when the supply crate lands for the first time. |
| `DestroyCrateEvent` | `DestroyCrateEvent<public>:listenable(?agent) = external {}` | Signaled when the supply crate is destroyed. Sends the destroying `agent`. If no `agent` destroyed the crate then `false` is returned. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Spawn](Spawn.md) | Spawns a supply drop provided one hasn't already spawned. *Owning Team* is set to `Agent`'s team. |
| [DestroyBalloon](DestroyBalloon.md) | Destroys the balloon and causes the supply crate to freefall. |
| [Open](Open.md) | Opens the supply crate, ignoring the locked or unlocked state. `Agent` acts as the instigator of the open action. |
| [Lock](Lock.md) | Locks the supply crate so `agent`s cannot open it. |
| [Unlock](Unlock.md) | Unlocks the supply crate so `agent`s can open it. |
| [DestroySpawnedDrops](DestroySpawnedDrops.md) | Destroys supply drops spawned by this device. |

## 実機での挙動
<!-- CHK:BEGIN -->
