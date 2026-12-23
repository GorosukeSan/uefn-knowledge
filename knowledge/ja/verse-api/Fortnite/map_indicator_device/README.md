# map_indicator_device

> 要約: ミニマップと全体マップにカスタムの注目地点やマーカーを作るデバイス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create custom points of interest and markers on the minimap and overview map.
map_indicator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [ActivateObjectivePulse](ActivateObjectivePulse.md) | Activates an objective pulse at `Agent`'s location pointing toward this device. |
| [DeactivateObjectivePulse](DeactivateObjectivePulse.md) | Deactivates the objective pulse at `Agent`'s location. |

## 実機での挙動
<!-- CHK:BEGIN -->
