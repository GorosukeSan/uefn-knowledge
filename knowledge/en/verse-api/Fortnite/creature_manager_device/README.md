# creature_manager_device

> Summary: Changes the health, damage, speed and more of creatures, one type at a time.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
[creature_spawner_device](../creature_spawner_device/README.md) and [creature_placer_device](../creature_placer_device/README.md) spawn creatures; this device decides how strong they are. Each one handles a single type, so place one for every type you want to change.

## How to use it
This example makes enemies tougher as more people play: 50 more health per player, and a little more speed with four or more.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

creature_scaling_device := class(creative_device):

    @editable
    Manager:creature_manager_device = creature_manager_device{}

    @editable
    Spawner:creature_spawner_device = creature_spawner_device{}

    @editable
    StartButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Disable()
        StartButton.InteractedWithEvent.Await()
        PlayerCount := GetPlayspace().GetPlayers().Length
        # Decide before the first creature appears
        set Manager.MaxHealth = option{100 + PlayerCount * 50}
        if (PlayerCount >= 4):
            set Manager.MovementSpeed = option{1.2}
        else:
            set Manager.MovementSpeed = false
        Spawner.Enable()
```

Only the type chosen in *Creature Type* changes. The default is *Fiend*, while the spawner's default is *Cube Random*, a mix of types. To make every enemy tougher as in the example, choose a single *Creature Type* on the spawner and select the same one here.

Every value is an optional such as `?int` or `?float`. `option{200}` overrides the stat, and `false` returns it to the original. That lets you change only the speed and leave the health alone.

`MovementSpeed` is a multiplier, not a speed. `1.0` is the original speed, and the maximum is double.

## Behavior and notes
- The *Affected Creatures* setting decides which creatures a change reaches. By default, only creatures spawned after the change are affected. Choose *New and Existing Creatures* to include those already out.
- Values outside the range are clamped: health 1-10000, score 0-100, damage 0-500, speed multiplier 0-2.
- `MatchingCreatureTypeEliminatedEvent` sends the person who eliminated a creature of the selected type. Use it to score each type differently.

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
| Field | Type | Description |
| --- | --- | --- |
| `MaxHealth` | `?int` | Health override (1-10000). `false` keeps the original. |
| `Score` | `?int` | Score override (0-100). `false` keeps the original. |
| `DamageToPlayer` | `?float` | Override for damage to players (0-500). `false` keeps the original. |
| `DamageToEnvironment` | `?float` | Override for damage to the environment (0-500). `false` keeps the original. |
| `MovementSpeed` | `?float` | Multiplier on the original speed (0.0-2.0). `false` keeps the original. |
| `AllowWeaponKnockback` | `logic` | Whether weapon hits can knock the creature back. |
| `MatchingCreatureTypeEliminatedEvent` | `listenable(agent)` | Sends the `agent` who eliminated a creature of the selected type. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Enables this device. |
| `Disable` | Disables this device. |
