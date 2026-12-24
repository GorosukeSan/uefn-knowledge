# creature_manager_device

> 要約: クリーチャーの種類を1つずつカスタマイズするデバイス。種類ごとに複数置いて使う。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Used to customize one creature type at a time. Place multiple `creature_manager_device`s for each type of creature on your island.
# Changing properties will respect the `Affected Creatures` property of the
# device. If `Affected Creatures` is set to `New Pawns Only`, only new spawns will
# get the changed property values. If set to `New and Existing Pawns`, all creatures
# spawned from this device and new ones will have the new properties.
creature_manager_device<public> := class<concrete><final>(creative_device_base):
    # If set, the health value of the creature is overridden.
    # If an override is not specified, the default Health of the creature is used.
    # This value is clamped between 1 and 10000.
    var MaxHealth<public>:?int = external {}

    # If a value is given, the `Score` value of the creature is overridden.
    # If an override is not specified, the default `Score` of the creature is used.
    # This value is clamped between 0 and 100.
    var Score<public>:?int = external {}

    # If a value is given, the `DamageToPlayer` value of the creature is overridden.
    # If an override is not specified, the default `DamageToPlayer` of the creature is used.
    # This value is clamped between 0 and 500.
    var DamageToPlayer<public>:?float = external {}

    # If a value is given, the `DamageToEnvironment` value of the creature is overridden.
    # If an override is not specified, the default `DamageToEnvironment` of the creature is used.
    # This value is clamped between 0 and 500.
    var DamageToEnvironment<public>:?float = external {}

    # If a value is given, the `SpeedMultiplier` value is applied to the default speed of the creature.
    # If an override is not specified, the creature moves at its default speed.
    # This value is clamped between 0.0 and 2.0.
    var MovementSpeed<public>:?float = external {}

    # Determines if the selected Creature type can be knocked back by weapon impacts.
    var AllowWeaponKnockback<public>:logic = external {}

    # Signaled when a creature of the selected *Creature Type* is eliminated.
    # Sends the `agent` that eliminated the creature.
    MatchingCreatureTypeEliminatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `MaxHealth` | `var MaxHealth<public>:?int = external {}` | 設定すると、creature の体力値を上書きする。上書きを指定しない場合は、creature の既定の体力を使う。この値は 1〜10000 にクランプされる。 |
| `Score` | `var Score<public>:?int = external {}` | 値を指定すると、creature の `Score` 値を上書きする。上書きを指定しない場合は、creature の既定の `Score` を使う。この値は 0〜100 にクランプされる。 |
| `DamageToPlayer` | `var DamageToPlayer<public>:?float = external {}` | 値を指定すると、creature の `DamageToPlayer` 値を上書きする。上書きを指定しない場合は、creature の既定の `DamageToPlayer` を使う。この値は 0〜500 にクランプされる。 |
| `DamageToEnvironment` | `var DamageToEnvironment<public>:?float = external {}` | 値を指定すると、creature の `DamageToEnvironment` 値を上書きする。上書きを指定しない場合は、creature の既定の `DamageToEnvironment` を使う。この値は 0〜500 にクランプされる。 |
| `MovementSpeed` | `var MovementSpeed<public>:?float = external {}` | 値を指定すると、`SpeedMultiplier` の値が creature の既定の速度に適用される。上書きを指定しない場合、creature は既定の速度で移動する。この値は 0.0〜2.0 にクランプされる。 |
| `AllowWeaponKnockback` | `var AllowWeaponKnockback<public>:logic = external {}` | 選択した Creature タイプが、武器の命中でノックバックするかどうかを決める。 |
| `MatchingCreatureTypeEliminatedEvent` | `MatchingCreatureTypeEliminatedEvent<public>:listenable(agent) = external {}` | 選択した *Creature Type* の creature が排除されたときに通知する。creature を排除した `agent` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
