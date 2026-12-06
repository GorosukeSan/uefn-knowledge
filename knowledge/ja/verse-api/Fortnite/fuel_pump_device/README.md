# fuel_pump_device

> 要約: 乗り物の燃料源になるデバイス。壊れると `agent` や環境に大きなダメージを与えることもある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to provide fuel sources for vehicles. Can also be used to deal considerable damage to `agent`s and the environment when destroyed.
fuel_pump_device<public> := class<concrete><final>(creative_device_base):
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
