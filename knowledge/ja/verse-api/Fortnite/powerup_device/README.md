# powerup_device

> 要約: `ItemPickedUpEvent` など共通のイベントを持つ、パワーアップデバイスの基底クラス。`creative_device_base` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for various powerup devices offering common events like `ItemPickedUpEvent`.
powerup_device<public> := class<abstract><epic_internal>(creative_device_base):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ItemPickedUpEvent` | `ItemPickedUpEvent<public>:listenable(agent) = external {}` | Signaled when the powerup is picked up by an `agent`. Sends the `agent` that picked up the powerup. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Spawn](Spawn.md) | Spawns the powerup into the experience so users can interact with it. |
| [Despawn](Despawn.md) | Despawns this powerup from the experience. |
| [SetDuration](SetDuration.md) | Updates the *Duration* for this powerup, clamped to the Min and Max defined in the device. Will not apply to any current |
| [GetDuration](GetDuration.md) | Returns the *Duration* that this powerup will be active for on any player it is applied to. |
| [GetRemainingTime](GetRemainingTime.md) | If the `Agent` has the effect applied to them, this will return the remaining time the effect has. Returns -1.0 if the e |
| [HasEffect](HasEffect.md) | Returns the `Agent` has the powerup's effect (or another of the same type) applied to them. |
| [IsSpawned](IsSpawned.md) | Succeeds if the powerup is currently spawned. |
| [Pickup](Pickup.md) | Grants this powerup to `Agent`. |
| [Clear](Clear.md) | Removes the powerup effect from `Agent`. |
| [ClearForAll](ClearForAll.md) | Removes the powerup effect without an agent reference. Requires *Apply To* set to *All Players*. |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
