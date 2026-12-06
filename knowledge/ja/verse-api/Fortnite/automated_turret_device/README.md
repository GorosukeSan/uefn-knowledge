# automated_turret_device

> 要約: 近くの標的を探して撃つタレット。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a customizable turret that can search for nearby targets.
automated_turret_device<public> := class<concrete><final>(creative_device_base, healthful, healable):
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(?agent) = external {}` | Triggers when someone enters the activation radius while nobody else is there. Sends the activating `agent`. If the activator is a non-agent then `false` is ret |
| `DamagedEvent` | `DamagedEvent<public>:listenable(?agent) = external {}` | Triggers when the turret is damaged. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(?agent) = external {}` | Triggers when the turret is destroyed. Sends the triggering `agent`. If the activator is a non-agent then `false` is returned. |
| `TargetFoundEvent` | `TargetFoundEvent<public>:listenable(agent) = external {}` | Triggers when the turret finds a target. Sends the `agent` that was found. |
| `TargetLostEvent` | `TargetLostEvent<public>:listenable(agent) = external {}` | Triggers when the turret loses a target. Sends the `agent` that was lost. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) |  |
| [SetHealth](SetHealth.md) |  |
| [GetMaxHealth](GetMaxHealth.md) |  |
| [SetMaxHealth](SetMaxHealth.md) |  |
| [Heal](Heal.md) |  |
| [HealedEvent](HealedEvent.md) |  |
| [Enable](Enable.md) | Enables the turret to rotate, target, and track. |
| [Disable](Disable.md) | Disables the turret, causing it to close and ignore its activation radius. |
| [UseDefaultTeam](UseDefaultTeam.md) | Set the turret to the Default Team. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [UseTeamWildlifeAndCreatures](UseTeamWildlifeAndCreatures.md) | Set the turret to the Wildlife & Creatures team. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [SetTeam](SetTeam.md) | Set the turret to the same team as the supplied `Agent`. * Only usable if `Possible Targets` is not set to `Everyone`. |
| [GetTarget](GetTarget.md) | Returns the `agent` currently targeted by the device. |
| [SetTarget](SetTarget.md) | Set the supplied `Agent` as the turret's target. * The target will only change if `Agent` is within the activation radiu |
| [ClearTarget](ClearTarget.md) | Clears the turret's current target and returns the turret to searching for targets. * If the current target is still in |
| [SetDamage](SetDamage.md) | Sets the amount of damage the turret will do per shot to targets to `Damage`. |
| [SetActivationRange](SetActivationRange.md) | Sets the range in meters at which the turret will activate to `Range`. This is clamped between `2.0` and `100.0` meters. |
| [SetTargetRange](SetTargetRange.md) | Sets the range in meters at which the turret will target to `Range`. This is clamped between `2.0` and `100.0` meters. S |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いたままの体力と標的` → `health=2000.000000/2000.000000 target=none`
