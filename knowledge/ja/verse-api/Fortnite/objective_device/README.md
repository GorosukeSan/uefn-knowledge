# objective_device

> 要約: 目標として選べる、壊せるデバイスの一覧を提供するデバイス。`healthful`・`damageable` などを実装する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Provides a collection of destructible devices that you can select from to use as objectives in your game.
objective_device<public> := class<concrete><final>(creative_device_base, healthful, damageable, healable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(agent) = external {}` | Signaled when this device has been destroyed by an `agent`. Sends the `agent` that destroyed this device. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) |  |
| [SetHealth](SetHealth.md) |  |
| [GetMaxHealth](GetMaxHealth.md) |  |
| [SetMaxHealth](SetMaxHealth.md) |  |
| [Damage](Damage.md) |  |
| [DamagedEvent](DamagedEvent.md) |  |
| [Heal](Heal.md) |  |
| [HealedEvent](HealedEvent.md) |  |
| [Show](Show.md) | Shows this device in the world. |
| [Hide](Hide.md) | Hides this device from the world. |
| [ActivateObjectivePulse](ActivateObjectivePulse.md) | Activates an objective pulse at `Agent`'s location pointing toward this device. |
| [DeactivateObjectivePulse](DeactivateObjectivePulse.md) | Deactivates the objective pulse at `Agent`'s location. |
| [Destroy](Destroy.md) | Destroys the objective item. This is done regardless of the visibility or health of the item. |
| [SetInvulnerable](SetInvulnerable.md) | Sets the device either invulnerable or damageable |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの体力` → `health=100.000000/100.000000`
