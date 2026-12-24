# fuel_pump_device

> 要約: 乗り物に燃料を入れる給油機です。燃料が空になったことを知り、入れ直せます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
燃料が限られたレースやサバイバルで、給油所を取り合わせるときに使います。乗り入れるだけで給油と修理が済む場所にしたい場合は[service_station_device](../service_station_device/README.md)を使います。

## 使い方
次の例は、空になってから60秒後に燃料が戻る給油所です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

pump_refill_device := class(creative_device):

    @editable
    Pump:fuel_pump_device = fuel_pump_device{}

    @editable
    RefillSeconds:float = 60.0

    OnBegin<override>()<suspends>:void =
        loop:
            Pump.EmptyEvent.Await()
            Sleep(RefillSeconds)
            Pump.Reset()
```

デフォルトでは燃料が無限なので、このままでは`EmptyEvent`が届きません。「無限燃料」（*Infinite Fuel*）をオフにして、「燃料容量」（*Fuel Capacity*）（デフォルトは1000）で量を決めます。

## 動きと注意点
- `Empty(Agent)`は、渡した人に燃料を与える関数です。名前からは「給油機を空にする」だけに見えるので、注意が必要です。
- 壊れると、周りの人や物に大きなダメージを与えます。デフォルトでは壊れません（「破壊不可」（*Indestructible*））。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EmptyEvent` | `listenable(agent)` | 給油機を空にした人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Reset` | 燃料を「燃料容量」の量まで戻す。 |
| `Empty` | 渡した人に燃料を与える。 |
