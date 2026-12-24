# vine_rail_device

> 要約: グラインドレールのツタ版を作るカスタマイズ可能なデバイス。グラインド開始・終了のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a customizable vine version of the Grind Rails.
vine_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the vines.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the vines.
    Disable<public>():void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `vine_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `StartedGrindingEvent<public>:listenable(agent) = external {}` | `agent` がこの `vine_rail_device` でグラインドを始めたときに通知する。 |
| `EndedGrindingEvent` | `EndedGrindingEvent<public>:listenable(agent) = external {}` | `agent` がこの `vine_rail_device` でグラインドを始めたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にして、プレイヤーがつたの上でグラインドできるようにする。 |
| `Disable` | このデバイスを無効にして、プレイヤーがつたの上でグラインドできないようにする。 |
| `Hide` | トラックを非表示にする。有効であれば、プレイヤーはトラック上でグラインドできる。 |
| `Show` | このトラックを表示する。 |
