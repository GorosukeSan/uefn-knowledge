# creature_manager_device

> Summary: Used to customize one creature type at a time. Place multiple `creature_manager_device`s for each type of creature on your island. Changing properties will respect the `Affected Creatures` property of the device. If `Affected Creatures` is set to `New Pawns Only`, only new spawns will get the changed property values. If set to `New and Existing Pawns`, all creatures spawned from this device and new ones will have the new properties.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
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

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MaxHealth` | `var MaxHealth<public>:?int = external {}` | If set, the health value of the creature is overridden. If an override is not specified, the default Health of the creature is used. This value is clamped betwe |
| `Score` | `var Score<public>:?int = external {}` | If a value is given, the `Score` value of the creature is overridden. If an override is not specified, the default `Score` of the creature is used. This value i |
| `DamageToPlayer` | `var DamageToPlayer<public>:?float = external {}` | If a value is given, the `DamageToPlayer` value of the creature is overridden. If an override is not specified, the default `DamageToPlayer` of the creature is |
| `DamageToEnvironment` | `var DamageToEnvironment<public>:?float = external {}` | If a value is given, the `DamageToEnvironment` value of the creature is overridden. If an override is not specified, the default `DamageToEnvironment` of the cr |
| `MovementSpeed` | `var MovementSpeed<public>:?float = external {}` | If a value is given, the `SpeedMultiplier` value is applied to the default speed of the creature. If an override is not specified, the creature moves at its def |
| `AllowWeaponKnockback` | `var AllowWeaponKnockback<public>:logic = external {}` | Determines if the selected Creature type can be knocked back by weapon impacts. |
| `MatchingCreatureTypeEliminatedEvent` | `MatchingCreatureTypeEliminatedEvent<public>:listenable(agent) = external {}` | Signaled when a creature of the selected *Creature Type* is eliminated. Sends the `agent` that eliminated the creature. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Enable](Enable.md) | Enables this device. |
| [Disable](Disable.md) | Disables this device. |

## Behavior in the editor
<!-- CHK:BEGIN -->
