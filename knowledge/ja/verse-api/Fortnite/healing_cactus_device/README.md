# healing_cactus_device

> 要約: 破裂させると近くのプレイヤーを回復する実がなる、回復サボテンを作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Use to create a cactus with healing fruits that can be burst to heal nearby players.
healing_cactus_device<public> := class<concrete><final>(creative_device_base):
    # Triggers when the plant grows.
    GrowEvent<public>:listenable(tuple()) = external {}

    # Triggers when the plant bursts, passing in the triggering `agent`.
    BurstEvent<public>:listenable(?agent) = external {}

    # Enables the device to allow interaction and let it grow.
    Enable<public>():void = external {}

    # Disables the device to prevent interaction and growth.
    Disable<public>():void = external {}

    # Grows the plant if the device is enabled. If `Infinite Regrowths` is `false`, this is limited by `Maximum Regrowths`.
    # If someone is too close, the plant won't grow until they move away.
    Grow<public>():void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>(Agent:agent):void = external {}

    # Burst the plant if the device is enabled, passing in the triggering `agent`.
    # If there is no triggering `agent`, players will only be healed if `Heal Targets` is set to `Everyone`.
    Burst<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrowEvent` | `GrowEvent<public>:listenable(tuple()) = external {}` | 植物が成長したときに発生する。 |
| `BurstEvent` | `BurstEvent<public>:listenable(?agent) = external {}` | 植物がはじけたときに発生し、引き起こした`agent`を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | デバイスを有効にし、インタラクションと成長を許可する。 |
| `Disable` | デバイスを無効にし、インタラクションと成長を止める。 |
| `Grow` | デバイスが有効なら植物を成長させる。`Infinite Regrowths`が`false`なら`Maximum Regrowths`で回数が制限される。 |
| `Burst` | デバイスが有効なら植物を破裂させる。トリガーした`agent`を渡せる。`agent`がない場合、`Heal Targets`が`Everyone`のときだけプレイヤーが回復する。 |
