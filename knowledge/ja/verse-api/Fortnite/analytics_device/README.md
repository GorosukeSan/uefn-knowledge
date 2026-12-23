# analytics_device

> 要約: `agent` のイベントを記録して分析用データを作るためのデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to track `agent` events used to generate analytics.
analytics_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Submits an event for `Agent`.
    Submit<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Submit](Submit.md) | Submits an event for `Agent`. |

## 実機での挙動
<!-- CHK:BEGIN -->
