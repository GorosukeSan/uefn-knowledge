# grind_rail_device

> 要約: カスタマイズ可能なグラインドレールを作るデバイス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create customizable Grind Rails.
grind_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the rail.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the rail.
    Disable<public>():void = external {}

    # Sets the color of the Grind Rail.
    SetRailColor<public>(Color:color):void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `StartedGrindingEvent<public>:listenable(agent) = external {}` | `agent`がこの`grind_rail_device`でグラインドを始めたときに通知する。 |
| `EndedGrindingEvent` | `EndedGrindingEvent<public>:listenable(agent) = external {}` | `agent`がこの`grind_rail_device`でグラインドを始めたときに通知する。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にし、プレイヤーがレールでグラインドできるようにする。 |
| `Disable` | このデバイスを無効にし、プレイヤーがレールでグラインドできないようにする。 |
| `SetRailColor` | グラインドレールの色を`color`で設定する。 |
| `Hide` | トラックを非表示にする。有効な間はプレイヤーはトラック上でグラインドできる。 |
| `Show` | トラックを表示する。 |
