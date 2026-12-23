# fuel_pump_device

> 要約: 乗り物の燃料源になるデバイス。壊れると `agent` や環境に大きなダメージを与えることもある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to provide fuel sources for vehicles. Can also be used to deal considerable damage to `agent`s and the environment when destroyed.
fuel_pump_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the fuel pump is emptied.
    # Sends the `agent` that emptied the fuel pump.
    EmptyEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Resets fuel stock to *Fuel Capacity* value.
    (/Fortnite.com/Devices/fuel_pump_device:)Reset<public>():void = external {}

    # Grants fuel to `Agent`.
    Empty<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EmptyEvent` | `EmptyEvent<public>:listenable(agent) = external {}` | Signaled when the fuel pump is emptied. Sends the `agent` that emptied the fuel pump. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Resets fuel stock to *Fuel Capacity* value. |
| [Empty](Empty.md) | Grants fuel to `Agent`. |

## 実機での挙動
<!-- CHK:BEGIN -->
