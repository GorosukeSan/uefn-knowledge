# trick_tile_device

> 要約: 作動すると設置されたタイルを破壊するトラップデバイス。タイル除去時の `ActivatedEvent` と作動時の `TriggeredEvent` を持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# A trap device that destroys the tile it's placed on when activated.
trick_tile_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(agent) = external {}` | Signaled when the tile this device is attached to is removed. This may occur later than `TriggeredEvent` if *Activation Delay* is set on the device. Sends the ` |
| `TriggeredEvent` | `TriggeredEvent<public>:listenable(agent) = external {}` | Signaled when this device is triggered. Sends the `agent` that triggered this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. While disabled this device will not react to incoming events. |
| [ToggleEnabled](ToggleEnabled.md) | Flips the device between `Enabled` and `Disable`. |
| [Reset](Reset.md) | Restores the tile removed when this device was triggered. |
| [EnableAgentContactTrigger](EnableAgentContactTrigger.md) | Enables this device to trigger when an `agent` makes contact with the device. |
| [DisableAgentContactTrigger](DisableAgentContactTrigger.md) | Disables this device from triggering when an `agent` makes contact with the device. |
| [ToggleAgentContactTrigger](ToggleAgentContactTrigger.md) | Flips the device between `EnableAgentContactTrigger` and `DisableAgentContactTrigger. |
| [Trigger](Trigger.md) | Triggers the device, removing the associated tile. |
| [TeleportTo](TeleportTo.md) | Teleports the `trick_tile_device` to the specified `Position` and `Rotation`. Only the trigger will teleport, the target |
| [MoveTo](MoveTo.md) | Moves the `trick_tile_device` to the specified `Position` and `Rotation` over the specified time, in seconds. Only the t |
