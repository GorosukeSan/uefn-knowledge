# trick_tile_device

> 要約: 作動すると設置されたタイルを破壊するトラップデバイス。タイル除去時の `ActivatedEvent` と作動時の `TriggeredEvent` を持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# A trap device that destroys the tile it's placed on when activated.
trick_tile_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when the tile this device is attached to is removed. This may occur later than `TriggeredEvent` if *Activation Delay* is set on the device.
    # Sends the `agent` that activated this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Signaled when this device is triggered.
    # Sends the `agent` that triggered this device.
    TriggeredEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device. While disabled this device will not react to incoming events.
    Disable<public>():void = external {}

    # Flips the device between `Enabled` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Restores the tile removed when this device was triggered.
    (/Fortnite.com/Devices/trick_tile_device:)Reset<public>():void = external {}

    # Enables this device to trigger when an `agent` makes contact with the device.
    EnableAgentContactTrigger<public>():void = external {}

    # Disables this device from triggering when an `agent` makes contact with the device.
    DisableAgentContactTrigger<public>():void = external {}

    # Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger.
    ToggleAgentContactTrigger<public>():void = external {}

    # Triggers the device, removing the associated tile.
    Trigger<public>():void = external {}

    # Teleports the `trick_tile_device` to the specified `Position` and `Rotation`.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `trick_tile_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    # Only the trigger will teleport, the target buildings will not change.
    TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `trick_tile_device` to the specified `Transform` over the specified time, in seconds.
    # Only the trigger will move, the target buildings will not change.
    MoveTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | この device が付いているタイルが取り除かれたときに通知する。device に *Activation Delay* が設定されていると、`TriggeredEvent` より後になることがある。この device を作動させた `agent` を送る。 |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(agent) = external {}` | この device がトリガーされたときに通知する。この device をトリガーした `agent` を送る。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。無効の間は、受け取ったイベントに反応しない。 |
| `ToggleEnabled` | 有効と無効を切り替える。 |
| `Reset` | このデバイスがトリガーされたときに取り除かれたタイルを元に戻す。 |
| `EnableAgentContactTrigger` | `agent` がデバイスに接触したときにトリガーされるようにする。 |
| `DisableAgentContactTrigger` | `agent` がデバイスに接触したときにトリガーされないようにする。 |
| `ToggleAgentContactTrigger` | `EnableAgentContactTrigger` と `DisableAgentContactTrigger` を切り替える。 |
| `Trigger` | デバイスをトリガーして、関連付けられたタイルを取り除く。 |
| `TeleportTo` | `trick_tile_device` を、指定した `Position` と `Rotation` へテレポートする。テレポートするのはトリガーだけで、対象の建築物は変わらない。失敗することがある（`<decides>`）。 |
| `MoveTo` | `trick_tile_device` を、指定した `Position` と `Rotation` へ `OverTime` 秒かけて移動する。移動するのはトリガーだけで、対象の建築物は変わらない。待機する（`<suspends>`）。 |
