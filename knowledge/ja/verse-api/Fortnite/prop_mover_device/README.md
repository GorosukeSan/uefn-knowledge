# prop_mover_device

> 要約: 建物やプロップを動かし、さまざまな衝突イベントへの反応をカスタマイズするデバイス。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Used to move around a building or prop, and customize responses to various collision event types.
prop_mover_device<public> := class<concrete><final>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `EnabledEvent` | `EnabledEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is enabled. |
| `DisabledEvent` | `DisabledEvent<public>:listenable(tuple()) = external {}` | Signaled when this device is disabled. |
| `BeganEvent` | `BeganEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop movement begins. |
| `EndedEvent` | `EndedEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop movement ends. |
| `FinishedEvent` | `FinishedEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop reaches its destination. |
| `MovementModeChangedEvent` | `MovementModeChangedEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop changes its direction. |
| `AgentHitEvent` | `AgentHitEvent<public>:listenable(agent) = external {}` | Signaled when the prop hits an `agent`. Sends the `agent` hit by the prop. |
| `AIHitEvent` | `AIHitEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop hits a creature, animal, or NPC. |
| `PropHitEvent` | `PropHitEvent<public>:listenable(tuple()) = external {}` | Signaled when the prop hits another prop. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |
| [Reset](Reset.md) | Moves the prop to its original position. |
| [Begin](Begin.md) | Begins the prop moving. |
| [End](End.md) | Ends the prop moving. |
| [Advance](Advance.md) | Moves the prop forward based on this device's default configuration, ignoring the prop's previous movement. |
| [Reverse](Reverse.md) | Reverses the prop's moving direction. |
| [SetTargetDistance](SetTargetDistance.md) | Sets the total distance (in meters) that the prop will move. |
| [GetTargetDistance](GetTargetDistance.md) | Returns the total distance (in meters) that the prop will move. |
| [SetTargetSpeed](SetTargetSpeed.md) | Sets the speed (in meters per second) at which the prop will move to its destination. |
| [GetTargetSpeed](GetTargetSpeed.md) | Returns the speed (in meters per second) at which the prop mover will move the prop to its destination. |
