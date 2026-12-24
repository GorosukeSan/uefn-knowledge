# wilds_plant_device

> 要約: プレイヤーが起爆して打ち上げられる爆発する実を持つ植物を作るデバイス。成長・爆発・打ち上げのイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create plants with explosive pods that players can detonate and launch.
wilds_plant_device<public> := class<concrete><final>(creative_device_base):
    # Triggers whenever the plant grows.
    GrowEvent<public>:listenable(tuple()) = external {}

    # Triggers whenever the plant or launched projectile explodes.
    #  * Sends the `agent` that initially launched the projectile or triggered an immediate explosion.
    #  * Sends `false` if no `agent` is found.
    ExplodeEvent<public>:listenable(?agent) = external {}

    # Triggers whenever the plant launches a projectile.
    #  * Sends the `agent` that triggered this event.
    #  * Sends `false` if no `agent` is found.
    LaunchEvent<public>:listenable(?agent) = external {}

    # Enables the device to allow interaction and let it grow.
    Enable<public>():void = external {}

    # Disables the device to prevent interaction and growth.
    Disable<public>():void = external {}

    # Grows the plant if the device is enabled. If *Infinite Regrowths* is `false`, this is limited by *Maximum Regrowths*.
    Grow<public>():void = external {}

    # Detonates the plant if the device is enabled.
    Explode<public>():void = external {}

    # Sets whether the plant can always regrow after launching a projectile or being destroyed.
    SetInfiniteRegrowths<public>(InfiniteRegrowths:logic):void = external {}

    # Sets how many times the plant can regrow after launching a projectile or being destroyed.
    #  * This applies across the device’s entire lifetime and is unaffected by *Enable* and *Disable*.
    #  * This value is clamped.
    SetMaximumRegrowths<public>(MaximumRegrowths:int):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrowEvent` | `GrowEvent<public>:listenable(tuple()) = external {}` | 植物が成長するたびに通知する。 |
| `ExplodeEvent` | `ExplodeEvent<public>:listenable(?agent) = external {}` | 植物または発射した飛翔体が爆発するたびに通知する。飛翔体を最初に発射した、または即時爆発を起こした `agent` を送る。`agent` が見つからない場合は `false` を送る。 |
| `LaunchEvent` | `LaunchEvent<public>:listenable(?agent) = external {}` | 植物が飛翔体を発射するたびに通知する。このイベントを引き起こした `agent` を送る。`agent` が見つからない場合は `false` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にして、操作と成長ができるようにする。 |
| `Disable` | デバイスを無効にして、操作と成長ができないようにする。 |
| `Grow` | デバイスが有効なら、植物を成長させる。 |
| `Explode` | デバイスが有効なら、植物を爆発させる。 |
| `SetInfiniteRegrowths` | 植物が、弾を発射した後や破壊された後に常に再成長できるかどうかを設定する。 |
| [SetMaximumRegrowths](SetMaximumRegrowths.md) | 植物が、弾を発射した後や破壊された後に再成長できる回数を設定する。デバイスの生存期間全体に適用され、`Enable` と `Disable` の影響を受けない。 |
