# explosive_device

> 要約: 破壊または作動したときに周囲の半径内にダメージを与えるハザード。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hazard which deals damage in a radius around it when destroyed or triggered.
explosive_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device explodes.
    # Sends the `agent` that caused the explosion.
    ExplodedEvent<public>:listenable(agent) = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device.
    (/Fortnite.com/Devices/explosive_device:)Reset<public>():void = external {}

    # Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
    Explode<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ExplodedEvent` | `ExplodedEvent<public>:listenable(agent) = external {}` | この device が爆発したときに通知する。爆発を引き起こした `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Show](Show.md) | このデバイスをワールドに表示する。 |
| [Hide](Hide.md) | このデバイスをワールドから隠す。 |
| [Reset](Reset.md) | このデバイスをリセットする。 |
| [Explode](Explode.md) | このデバイスを爆発させる。結果の `ExplodedEvent` に `Agent` を instigator として渡す。 |
