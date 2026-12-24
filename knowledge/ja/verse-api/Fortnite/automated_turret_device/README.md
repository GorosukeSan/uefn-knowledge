# automated_turret_device

> 要約: 近くの標的を探して撃つタレット。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to create a customizable turret that can search for nearby targets.
automated_turret_device<public> := class<concrete><final>(creative_device_base, healthful, healable):
    GetHealth<override>()<transacts>:float = external {}

    SetHealth<override>(Health:float)<transacts>:void = external {}

    GetMaxHealth<override>()<transacts>:float = external {}

    SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}

    Heal<override>(Amount:float):void = external {}

    Heal<override>(Args:healing_args):void = external {}

    HealedEvent<override>():listenable(healing_result) = external {}

    # Triggers when someone enters the activation radius while nobody else is there.
    # Sends the activating `agent`. If the activator is a non-agent then `false` is returned.
    ActivatedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is damaged.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DamagedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret is destroyed.
    # Sends the triggering `agent`. If the activator is a non-agent then `false` is returned.
    DestroyedEvent<public>:listenable(?agent) = external {}

    # Triggers when the turret finds a target.
    # Sends the `agent` that was found.
    TargetFoundEvent<public>:listenable(agent) = external {}

    # Triggers when the turret loses a target.
    # Sends the `agent` that was lost.
    TargetLostEvent<public>:listenable(agent) = external {}

    # Enables the turret to rotate, target, and track.
    Enable<public>():void = external {}

    # Disables the turret, causing it to close and ignore its activation radius.
    Disable<public>():void = external {}

    # Set the turret to the Default Team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseDefaultTeam<public>():void = external {}

    # Set the turret to the Wildlife & Creatures team.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    UseTeamWildlifeAndCreatures<public>():void = external {}

    # Set the turret to the same team as the supplied `Agent`.
    #  * Only usable if `Possible Targets` is not set to `Everyone`.
    (/Fortnite.com/Devices/automated_turret_device:)SetTeam<public>(Agent:agent):void = external {}

    # Returns the `agent` currently targeted by the device.
    GetTarget<public>():?agent = external {}

    # Set the supplied `Agent` as the turret's target.
    #  * The target will only change if `Agent` is within the activation radius, has direct line-of-sight to the turret,
    # is on a targetable team as determined by `Possible Targets`, and is not Down But Not Out.
    SetTarget<public>(Agent:agent):void = external {}

    # Clears the turret's current target and returns the turret to searching for targets.
    #  * If the current target is still in range, it'll likely be the best target, and will be reacquired.
    #  * Combine with disabled targeting for best results.
    ClearTarget<public>():void = external {}

    # Sets the amount of damage the turret will do per shot to targets to `Damage`.
    SetDamage<public>(Damage:float):void = external {}

    # Sets the range in meters at which the turret will activate to `Range`.
    # This is clamped between `2.0` and `100.0` meters.
    SetActivationRange<public>(Range:float):void = external {}

    # Sets the range in meters at which the turret will target to `Range`.
    # This is clamped between `2.0` and `100.0` meters. Setting it lower than 2m will disable Targeting.
    SetTargetRange<public>(Range:float):void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `ActivatedEvent` | `ActivatedEvent<public>:listenable(?agent) = external {}` | 作動範囲に誰もいない状態で誰かが入ったときに発火する。作動させた `agent` を渡す。作動させたのが agent でない場合は `false` が返る。 |
| `DamagedEvent` | `DamagedEvent<public>:listenable(?agent) = external {}` | タレットがダメージを受けたときに発火する。引き起こした `agent` を渡す。作動させたのが agent でない場合は `false` が返る。 |
| `DestroyedEvent` | `DestroyedEvent<public>:listenable(?agent) = external {}` | タレットが破壊されたときに発火する。引き起こした `agent` を渡す。作動させたのが agent でない場合は `false` が返る。 |
| `TargetFoundEvent` | `TargetFoundEvent<public>:listenable(agent) = external {}` | タレットがターゲットを見つけたときに発火する。見つけた `agent` を渡す。 |
| `TargetLostEvent` | `TargetLostEvent<public>:listenable(agent) = external {}` | タレットがターゲットを見失ったときに発火する。見失った `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetHealth](GetHealth.md) |  |
| [SetHealth](SetHealth.md) |  |
| [GetMaxHealth](GetMaxHealth.md) |  |
| [SetMaxHealth](SetMaxHealth.md) |  |
| [Heal](Heal.md) |  |
| [HealedEvent](HealedEvent.md) |  |
| [Enable](Enable.md) | タレットを動かす（回転・探索・追尾）。 |
| [Disable](Disable.md) | タレットを止める（閉じて、近づいても動かない）。 |
| `UseDefaultTeam` | タレットのチームを設定どおりに戻す。 |
| `UseTeamWildlifeAndCreatures` | タレットを野生動物・クリーチャーのチームにする。 |
| `SetTeam` | タレットを agent と同じチームにする。 |
| [GetTarget](GetTarget.md) | 今の標的の agent を返す（いなければ false）。 |
| [SetTarget](SetTarget.md) | agent を標的にする。 |
| [ClearTarget](ClearTarget.md) | 標的を外して探し直す。 |
| `SetDamage` | 1 発のダメージを設定する。 |
| `SetActivationRange` | 動き出す距離（m、2〜100 に丸める）を設定する。 |
| `SetTargetRange` | 標的を狙う距離（m）を設定する。 |

## 実機での挙動
- v44.00: `置いたままの体力と標的` → `health=2000.000000/2000.000000 target=none`
<!-- CHK:BEGIN -->
