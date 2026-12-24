# wilds_plant_device

> 要約: 爆発する実をつける植物を出すデバイスです。実は、その場で爆発させることも、飛ばすこともできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
飛ばしてぶつける天然の爆弾や、連鎖して道を切り開く仕掛けに使います。爆発や回復をする置き物は、効果で選びます。

| 起こること | 使うデバイス |
| --- | --- |
| 実が爆発する。飛ばしてぶつけられる | `wilds_plant_device` |
| 実がはじけて、近くの人が回復する | [healing_cactus_device](../healing_cactus_device/README.md) |
| 樽が飛んで爆発し、周りにニトロを与える | [nitro_barrel_spawner_device](../nitro_barrel_spawner_device/README.md) |

## 使い方
次の例は、1本目が爆発すると、並べた植物が0.4秒おきに続けて爆発します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

chain_blast_device := class(creative_device):

    @editable
    FirstPlant:wilds_plant_device = wilds_plant_device{}

    # 爆発させたい順に並べる
    @editable
    NextPlants:[]wilds_plant_device = array{}

    @editable
    StepSeconds:float = 0.4

    OnBegin<override>()<suspends>:void =
        loop:
            FirstPlant.ExplodeEvent.Await()
            for (Plant : NextPlants):
                Sleep(StepSeconds)
                Plant.Explode()
```

2本目からは`Explode`で起爆しています。待っているのは1本目のイベントだけなので、途中の植物を撃っても連鎖は始まりません。

### 育つ回数を決める
`SetInfiniteRegrowths(false)`と`SetMaximumRegrowths(3)`を組で呼ぶと、3回育ち直したところで終わります。この回数は、デバイスが動き始めてからの合計です。`Disable`してから`Enable`しても、数え直しにはなりません。

## 動きと注意点
- `LaunchEvent`は実を飛ばしたとき、`ExplodeEvent`は植物か、飛ばした実が爆発したときに届きます。爆発の方が渡すのは、最初に飛ばした人か、その場で爆発させた人です。
- どちらも`?agent`なので、人が見つからなければ`false`です。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `GrowEvent` | `listenable(tuple())` | 植物が育ったときに届く。 |
| `ExplodeEvent` | `listenable(?agent)` | 植物か、飛ばした実が爆発したときに届く。最初に飛ばした人か、起爆した人がいれば渡す。 |
| `LaunchEvent` | `listenable(?agent)` | 実を飛ばしたときに届く。飛ばした人がいれば渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。育つようになり、触れられる。 |
| `Disable` | 無効にする。育たず、触れられない。 |
| `Grow` | 育てる。上限を付けている場合は、その回数まで。 |
| `Explode` | 有効なら爆発させる。 |
| `SetInfiniteRegrowths` | 何度でも育ち直すかを決める。 |
| `SetMaximumRegrowths` | 育ち直せる回数の上限を決める。 |
