# teleporter_device

> 要約: `agent` や `creative_props` を場所間で瞬時に移動させるカスタマイズ可能なリフトのデバイス。島内の移動や別島へのテレポートに使え、入場・テレポート完了のイベントを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Customizable rift that allows `agent`s and `creative_props` to move instantly between locations. You can use this to move players around your island, or create multi-island experiences with teleporters that take players from one island to another.
teleporter_device<public> := class<concrete><final>(creative_device_base, enableable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EnterEvent` | `EnterEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` enters this device. Sends the `agent` that entered this device. |
| `TeleportedEvent` | `TeleportedEvent<public>:listenable(agent) = external {}` | Signaled when an `agent` emerges from this device. Sends the `agent` that emerged from this device. |
| `EnterPropEvent` | `EnterPropEvent<public>:listenable(creative_prop) = external {}` | Signaled when a 'creative_prop' enters this device. Sends the 'creative_prop' that entered this device. |
| `TeleportPropEvent` | `TeleportPropEvent<public>:listenable(creative_prop) = external {}` | Signaled when a `creative_prop` emerges from this device. Sends the `creative_prop` that emerged from this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Activate](Activate.md) | Teleport `Agent` to the target group using this device. |
| [ActivateLinkToTarget](ActivateLinkToTarget.md) | When a link is activated, the current destination teleporter will be able to bring the `agent` back to this origin telep |
| [DeactivateLinkToTarget](DeactivateLinkToTarget.md) | Deactivates any currently active Link. The current destination teleporter will no longer be able to return the agent to |
| [ResetLinkToTarget](ResetLinkToTarget.md) | Resets the currently selected destination teleporter, and selects an eligible destination. If the target is a *Teleporte |
| [Teleport](Teleport.md) | Teleport `Agent` to this device. |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |
