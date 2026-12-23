# radio_device

> 要約: `creative_device_base` を継承するラジオデバイス。デバイス自身、または登録した1人以上の `agent` に厳選された音楽を再生する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to play curated music from the device or one or more registered `agent`s.
radio_device<public> := class<concrete><final>(creative_device_base):
    # Starts playing audio from this device.
    Play<public>():void = external {}

    # Stops playing audio from this device.
    Stop<public>():void = external {}

    # Adds the specified agent as a target for the Radio to play audio from
    Register<public>(Agent:agent):void = external {}

    # Removes the specified agent as a target for the Radio to play audio from if previously Registered
    Unregister<public>(Agent:agent):void = external {}

    # Removes all previously registered agents as targets for the Radio to play audio from
    UnregisterAll<public>():void = external {}

    # Shows this device in the world.
    Show<public>()<transacts>:void = external {}

    # Hides this device from the world.
    Hide<public>()<transacts>:void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Play](Play.md) | Starts playing audio from this device. |
| [Stop](Stop.md) | Stops playing audio from this device. |
| [Register](Register.md) | Adds the specified agent as a target for the Radio to play audio from |
| [Unregister](Unregister.md) | Removes the specified agent as a target for the Radio to play audio from if previously Registered |
| [UnregisterAll](UnregisterAll.md) | Removes all previously registered agents as targets for the Radio to play audio from |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |

## 実機での挙動
<!-- CHK:BEGIN -->
